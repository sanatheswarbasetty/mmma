package com.mmma.api;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication(scanBasePackages = "com.mmma")
public class MmmaApiApplication {
    public static void main(String[] args) {
        SpringApplication.run(MmmaApiApplication.class, args);
    }
}
