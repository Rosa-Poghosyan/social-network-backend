import multer from 'multer';
import path from 'path';
import AppError from "./error.utils.js";


export const upload = (folder: string, allowTypes: string[], maxSizeMb: number) => {
    const storage = multer.diskStorage({
        destination: (req, file, cb) => cb(null, `uploads/${folder}`),
        filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
    });

    const fileFilter = (req: Express.Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
        if(allowTypes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new AppError(`Only ${allowTypes.join(', ')} files are allowed!`));
        }
    }

    return multer({
        storage,
        limits: {fileSize: maxSizeMb * 1024 * 1024},
        fileFilter
    })
}