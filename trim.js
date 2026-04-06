import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const inputPath = 'public/profile-pic.jpeg';
const outputPath = 'public/profile-trimmed.png';

async function processImage() {
    try {
        // Read original image
        const image = sharp(inputPath);
        const metadata = await image.metadata();
        console.log(`Original: ${metadata.width}x${metadata.height}`);
        
        // Trim the black background
        // threshold 20% to account for jpeg compression artifacts in black background
        await image
            .trim({ threshold: 45 }) 
            .png()
            .toFile(outputPath);
            
        console.log('Image trimmed successfully to ' + outputPath);
    } catch (error) {
        console.error('Error trimming image:', error);
    }
}

processImage();
