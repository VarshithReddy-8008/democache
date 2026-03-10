package com.example.demoCache;


import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

@Service
public class AiService {

    @Value("${huggingface.api.url}")
    private String apiUrl;

    @Value("${huggingface.api.token}")
    private String apiToken;

    private final RestTemplate restTemplate;

    public AiService(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }





//     public String askAi(String question) {

//     HttpHeaders headers = new HttpHeaders();
//     headers.setBearerAuth(this.apiToken);
//     headers.setContentType(MediaType.APPLICATION_JSON);

//     Map<String, Object> requestBody = new HashMap<>();
//     requestBody.put("model", "mistralai/Mistral-7B-Instruct-v0.2");

//     List<Map<String, String>> messages = new ArrayList<>();
//     Map<String, String> message = new HashMap<>();
//     message.put("role", "user");
//     message.put("content", question);

//     messages.add(message);
//     requestBody.put("messages", messages);

//     HttpEntity<Map<String, Object>> entity =
//             new HttpEntity<>(requestBody, headers);

//     ResponseEntity<String> response =
//             this.restTemplate.postForEntity(this.apiUrl, entity, String.class);

//     return response.getBody();
// }


// public String askAi(String question) {

//     try {
//         HttpHeaders headers = new HttpHeaders();
//         headers.setBearerAuth(this.apiToken);
//         headers.setContentType(MediaType.APPLICATION_JSON);

//         Map<String, Object> requestBody = new HashMap<>();
//         requestBody.put("model", "mistralai/Mistral-7B-Instruct-v0.2");

//         List<Map<String, String>> messages = new ArrayList<>();
//         Map<String, String> message = new HashMap<>();
//         message.put("role", "user");
//         message.put("content", question);

//         messages.add(message);
//         requestBody.put("messages", messages);

//         HttpEntity<Map<String, Object>> entity =
//                 new HttpEntity<>(requestBody, headers);

//         ResponseEntity<String> response =
//                 this.restTemplate.postForEntity(this.apiUrl, entity, String.class);

//         // 🔥 Parse JSON and extract only assistant message
//         ObjectMapper mapper = new ObjectMapper();
//         JsonNode root = mapper.readTree(response.getBody());

//         return root
//                 .get("choices")
//                 .get(0)
//                 .get("message")
//                 .get("content")
//                 .asText();

//     } catch (Exception e) {
//         e.printStackTrace();
//         return "Error calling AI service.";
//     }
// }

//
//----------------------------------
public String askAi(String question) 
{

    HttpHeaders headers = new HttpHeaders();
    headers.setBearerAuth(this.apiToken);
    headers.setContentType(MediaType.APPLICATION_JSON);

    Map<String, Object> body = Map.of(
            "model", "mistralai/Mistral-7B-Instruct-v0.2",
            "messages", List.of(
                    Map.of(
                            "role", "user",
                            "content", question
                    )
            )
    );

    HttpEntity<Map<String, Object>> entity = new HttpEntity<>(body, headers);

    ResponseEntity<Map> response =
            this.restTemplate.postForEntity(this.apiUrl, entity, Map.class);
    System.out.println(response+"==============================================");
    Map<String, Object> responseBody = response.getBody();
    System.out.println(responseBody+"==============================================");
    List<Map<String, Object>> choices =
            (List<Map<String, Object>>) responseBody.get("choices");
    System.out.println(choices+"==============================================");
    Map<String, Object> message =
            (Map<String, Object>) choices.get(0).get("message");
    System.out.println(message+"==============================================");
    return message.get("content").toString();
}





//   public String askAi(String question) 
//   {
//     System.out.println("1"+"------------------------------------------");
//     HttpHeaders headers = new HttpHeaders();
//     headers.setBearerAuth(this.apiToken);   // safer method
//     headers.setContentType(MediaType.APPLICATION_JSON);
//     System.out.println("2"+"------------------------------------------");
//     Map<String, String> body = new HashMap<>();
//     body.put("inputs", question);
//     System.out.println("3"+"------------------------------------------");
//     HttpEntity<Map<String, String>> entity = new HttpEntity<>(body, headers);
//     System.out.println("4"+"------------------------------------------");
//     ResponseEntity<String> response =
//             this.restTemplate.postForEntity(this.apiUrl, entity, String.class);

//     return response.getBody();
// }

}





