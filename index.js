import express from 'express';
import { config } from 'dotenv';
import fs from 'fs';
config();
import path from 'path';
import multer from 'multer';
import randID from 'hyperdyperid/lib/str10_36.js';
import archiver from 'archiver';

import { fileURLToPath } from 'url';
import handleDeletion from './lib/handleDeletion.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

const app = express();
const PORT = process.env.PORT;

app.set('view engine', 'ejs');
app.set('views', path.resolve('views'));

app.use(express.json());

const storage = multer.diskStorage(
    {
        destination: function (req, file, cb) {
            const filePath = path.join(__dirname, `uploads`)
            cb(null, filePath);
        },
        filename: function (req, file, cb) {
            const fileName = `Node_${randID.str10_36() + "_" + file.originalname}`;
            cb(null, fileName);
        }
    }
);

const limits = {
    fileSize: 20 * 1024 * 1024,
    files: 5
}

const upload = multer({ storage, limits });


app.get('/', (req, res) => {
    try {
        res.render('Home');
    } catch (error) {
        res.send("Error occured");
    }
})


app.post('/zip', upload.array('files'), (req, res) => {
    try {
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({
                status: false,
                message: "No Files Selected"
            });
        }

        const MAX_TOTAL = 20 * 1024 * 1024;
        const totalSize = req.files.reduce((sum, file) => sum + file.size, 0);

        if (totalSize > MAX_TOTAL) {
            return res.status(400).json({
                status: false,
                message: "Total upload exceeds 20MB"
            });
        }

        const zipFileName = `Node_${randID.str10_36()}.zip`

        const output = fs.createWriteStream(path.join(__dirname, `uploads/${zipFileName}`));

        const archive = archiver("zip", {
            zlib: { level: 9 }
        });

        archive.on("error", (err) => {
            console.error("Archive error:", err);
        });

        output.on("error", (err) => {
            console.log("Output-Stream error : ", err);
        })

        archive.pipe(output);

        req.files.forEach(file => {
            archive.file(file.path, { name: file.originalname });
        });

        archive.finalize();

        output.on("finish", () => {
            console.log("Zipping Done :", zipFileName);

            handleDeletion(req.files,path.join(__dirname, `uploads/${zipFileName}`));

            return res.status(200).json({
                status: true,
                file:zipFileName
            });
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            status: false,
            message: "Something Went Wrong"
        });
    }
});

app.get('/download/:zipFileName', (req, res) => {
    try {
        const { zipFileName } = req.params;

        const filePath = path.resolve(__dirname, 'uploads', zipFileName);

        if (!fs.existsSync(filePath)) {
            return res.status(404).render("NotFound");
        }
        return res.sendFile(filePath);
    } catch (error) {
        res.status(500).send("Internal Server Error");
    }
});


app.use((req, res) => {
    res.status(404).render('404');
})

app.listen(PORT, () => console.log("Server running at Port :", PORT));