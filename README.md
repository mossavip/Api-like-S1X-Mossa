# MOSSA S1X Likes API

## 🚀 API لزيادة اللايكات

API مشابه لـ BNGX ولكن باسم MOSSA S1X

### 📡 كيفية الاستخدام:

```
GET /add_likes?uid={uid}&key=MOSSA_S1X
```

### 📝 المعاملات:
- `uid`: معرف الحساب (مطلوب)
- `key`: مفتاح الوصول = `MOSSA_S1X` (مطلوب)

### 💡 مثال:
```
https://your-domain.vercel.app/add_likes?uid=123456789&key=MOSSA_S1X
```

### 📤 الاستجابة:
```json
{
  "success": true,
  "message": "تم إضافة 100 لايك بنجاح!",
  "data": {
    "uid": "123456789",
    "player_name": "اسم اللاعب",
    "likes_before": 50,
    "likes_added": 100,
    "likes_after": 150,
    "timestamp": "2025-08-07T20:30:00.000Z",
    "api_version": "MOSSA S1X v1.0",
    "developer": "MOSSA S1X"
  }
}
```

### 🔒 مفاتيح الوصول المقبولة:
- `MOSSA_S1X`
- `MOSSA.S1X` 
- `MOSSAS1X`

### ⚠️ رموز الأخطاء:
- `400`: معاملات مفقودة
- `401`: مفتاح وصول غير صحيح
- `404`: معرف الحساب غير موجود
- `500`: خطأ في الخادم

---
**by: MOSSA S1X**