package com.luxora.realestate.service.impl;

import com.luxora.realestate.exception.BadRequestException;
import com.luxora.realestate.service.FileStorageService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.io.*;
import java.nio.file.*;
import java.util.*;

@Service
public class FileStorageServiceImpl implements FileStorageService {
    private static final long MAX_BYTES = 5L * 1024 * 1024;
    private static final Map<String, String> TYPES = Map.of("image/jpeg", "jpg", "image/png", "png", "image/webp", "webp");
    private final Path root;

    public FileStorageServiceImpl(@Value("${app.upload-dir}") String dir) throws IOException {
        this.root = Paths.get(dir).toAbsolutePath().normalize();
        Files.createDirectories(root);
    }

    @Override
    public String storeImage(MultipartFile file) {
        if (file == null || file.isEmpty()) throw new BadRequestException("Choose an image to upload.");
        if (file.getSize() > MAX_BYTES) throw new BadRequestException("Each image must be 5 MB or smaller.");
        String ext = TYPES.get(file.getContentType());
        if (ext == null) throw new BadRequestException("Only JPG, PNG and WebP images are allowed.");
        try (InputStream in = file.getInputStream()) {
            byte[] head = in.readNBytes(12);
            if (!matchesSignature(head, ext)) throw new BadRequestException("That file is not a valid " + ext.toUpperCase() + " image.");
            String name = UUID.randomUUID() + "." + ext;
            try (InputStream again = file.getInputStream()) {
                Files.copy(again, root.resolve(name), StandardCopyOption.REPLACE_EXISTING);
            }
            return "/uploads/" + name;
        } catch (IOException e) {
            throw new BadRequestException("The image could not be saved. Please try again.");
        }
    }

    private boolean matchesSignature(byte[] h, String ext) {
        if (h.length < 12) return false;
        return switch (ext) {
            case "jpg" -> (h[0] & 0xFF) == 0xFF && (h[1] & 0xFF) == 0xD8;
            case "png" -> (h[0] & 0xFF) == 0x89 && h[1] == 'P' && h[2] == 'N' && h[3] == 'G';
            case "webp" -> h[0] == 'R' && h[1] == 'I' && h[2] == 'F' && h[3] == 'F' && h[8] == 'W' && h[9] == 'E' && h[10] == 'B' && h[11] == 'P';
            default -> false;
        };
    }
}
