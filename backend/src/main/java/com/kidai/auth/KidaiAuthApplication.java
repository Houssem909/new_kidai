package com.kidai.auth;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
@EnableAsync
public class KidaiAuthApplication {
    public static void main(String[] args) {
        SpringApplication.run(KidaiAuthApplication.class, args);
    }
}