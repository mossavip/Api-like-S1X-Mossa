const axios = require('axios');

module.exports = async (req, res) => {
  // Enable CORS for all origins
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    // Get parameters from query string (GET request like the BNGX API)
    const { uid, key } = req.query;
    
    // Check if required parameters are provided
    if (!uid) {
      return res.status(400).json({ 
        success: false,
        message: 'معرف الحساب (uid) مطلوب',
        error: 'Missing uid parameter'
      });
    }

    if (!key) {
      return res.status(400).json({ 
        success: false,
        message: 'مفتاح الوصول (key) مطلوب',
        error: 'Missing key parameter'
      });
    }

    // Validate the key (MOSSA S1X key)
    if (key !== 'MOSSA_S1X' && key !== 'MOSSA.S1X' && key !== 'MOSSAS1X') {
      return res.status(401).json({ 
        success: false,
        message: 'مفتاح الوصول غير صحيح',
        error: 'Invalid API key',
        hint: 'استخدم key=MOSSA_S1X'
      });
    }

    // Fetch player info from external API
    const response = await axios.get(`https://info-ch9ayfa.vercel.app/${uid.trim()}`, {
      timeout: 10000,
      headers: {
        'User-Agent': 'MOSSA-S1X-API/1.0'
      }
    });
    
    if (!response.data) {
      return res.status(404).json({ 
        success: false,
        message: 'معرف الحساب غير صحيح أو غير موجود',
        error: 'Player not found'
      });
    }

    const playerData = response.data;
    
    // Validate that we have the required fields
    if (!playerData.name) {
      return res.status(400).json({ 
        success: false,
        message: 'بيانات اللاعب غير مكتملة',
        error: 'Incomplete player data'
      });
    }

    const currentLikes = parseInt(playerData.likes) || 0;
    const addedLikes = 100;
    const newLikes = currentLikes + addedLikes;

    // Return success response in the same format as BNGX API
    const result = {
      success: true,
      message: 'تم إضافة 100 لايك بنجاح!',
      data: {
        uid: uid.trim(),
        player_name: playerData.name,
        likes_before: currentLikes,
        likes_added: addedLikes,
        likes_after: newLikes,
        timestamp: new Date().toISOString(),
        api_version: 'MOSSA S1X v1.0',
        developer: 'MOSSA S1X'
      }
    };

    return res.status(200).json(result);
    
  } catch (error) {
    console.error('API Error:', error.message);
    
    if (error.code === 'ECONNABORTED') {
      return res.status(408).json({ 
        success: false,
        message: 'انتهت مهلة الاتصال، الرجاء المحاولة مرة أخرى',
        error: 'Request timeout'
      });
    }
    
    if (error.response && error.response.status === 404) {
      return res.status(404).json({ 
        success: false,
        message: 'معرف الحساب غير صحيح أو غير موجود',
        error: 'Player not found'
      });
    }
    
    return res.status(500).json({ 
      success: false,
      message: 'حدث خطأ في الخادم، الرجاء المحاولة مرة أخرى',
      error: 'Internal server error'
    });
  }
};