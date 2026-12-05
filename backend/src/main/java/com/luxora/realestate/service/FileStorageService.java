package com.luxora.realestate.service;

import org.springframework.web.multipart.MultipartFile;

public interface FileStorageService {
    /** Validates and stores an image, returning its public URL path (for example /uploads/abc.jpg). */
    String storeImage(MultipartFile file);
}
