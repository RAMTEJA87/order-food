package com.smartdhaba;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;

@SpringBootApplication
@ConfigurationPropertiesScan
public class SmartDhabaApplication {

    public static void main(String[] args) {
        SpringApplication.run(SmartDhabaApplication.class, args);
    }
}
