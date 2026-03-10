# NodeZiip

NodeZiip is a simple **Node.js file compression service** that allows users to upload multiple files and download them as a **single ZIP archive**.  
Uploaded files are compressed on the server and automatically cleaned up to prevent unnecessary disk usage.

---

## Features

- Upload multiple files at once
- Compress files into a single `.zip`
- Secure temporary file storage
- Automatic deletion of uploaded files after zipping
- ZIP file automatically deleted after **5 minutes**
- Upload size validation
- Error handling for missing or expired files
- Simple API design

---

## Tech Stack

- **Node.js**
- **Express.js**
- **Multer** – file upload handling
- **Archiver** – zip compression
- **Node.js FS module** – file system operations

---

