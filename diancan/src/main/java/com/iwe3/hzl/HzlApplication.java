package com.iwe3.hzl;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
@MapperScan(basePackages = "com.iwe3.hzl.dao")
public class HzlApplication {

    public static void main(String[] args) {
        SpringApplication.run(HzlApplication.class, args);
    }
}
