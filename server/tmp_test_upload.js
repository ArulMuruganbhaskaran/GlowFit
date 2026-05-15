const db = require('./models/db');
console.log("Mock update & upload test");

try {
  const u = db.users.update(1, { skin_tone: 'dark' });
  console.log("User update success:", u);
  
  const upload = db.uploads.insert({
    user_id: 1,
    filename: 'test.jpg',
    skin_tone: 'dark',
    face_shape: 'Oval',
    body_type: 'Average'
  });
  console.log("Upload insert success:", upload);
} catch (e) {
  console.error("Error occurred:", e);
}
