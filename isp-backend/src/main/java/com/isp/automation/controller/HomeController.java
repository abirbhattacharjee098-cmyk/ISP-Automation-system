package com.isp.automation.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HomeController {

    @GetMapping("/")
    public String home() {
        return "ISP Automation API is running smoothly. Use /api/ endpoints to communicate with resources.";
    }
}
