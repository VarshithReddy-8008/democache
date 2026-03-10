package com.example.demoCache;


import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;


@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/ai")
public class AiController 
 {

    private final AiService aiService;

    public AiController(AiService aiService) {
        this.aiService = aiService;
    }

    // @PostMapping("/ask")
    // public ResponseEntity<String> ask(@RequestBody String question) {
    //     return ResponseEntity.ok(this.aiService.askAi(question));
    // }

    @GetMapping("/ask")
public ResponseEntity<String> ask(@RequestParam String question) {
    System.out.println("hii"+"------------------------------------------");
    return ResponseEntity.ok(this.aiService.askAi(question));
}

}
