package com.example.demoCache.controller;




import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.demoCache.services.SmsService;

@RestController
@CrossOrigin(originPatterns = "http://localhost:5173")
@RequestMapping("/sms")
public class SmsController 
{
    @Autowired
    private SmsService smsService;

     @GetMapping("/send") 
   public String sendSms(
        @RequestParam String phone,
        @RequestParam String message) 
    {

             System.out.println(phone+"---------------------------------------");
    phone = phone.trim();  // Remove spaces

    return this.smsService.sendSms(phone, message);
}

}
