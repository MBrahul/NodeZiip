import fs from 'fs'

const handleDeletion = (files = [] , zipPath) => {
    // Delete uploaded files
    files.forEach(file => {
        fs.unlink(file.path, (err) => {
            if (err) {
                console.error("Error deleting file:", file.path, err);
            }
        });
    });

    // delete zip after 5 minutes
    setTimeout(() => {
        fs.unlink(zipPath, (err) => {
            if (err) {
                console.log("Zip delete error:", err);
            } else {
                console.log("Zip deleted after 3 minutes:", zipPath);
            }
        });
    }, 3 * 60 * 1000);
}

export default handleDeletion;