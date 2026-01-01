package com.example.demo.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender javaMailSender;

    @Value("${spring.mail.username}")
    private String senderEmail;

    public void sendWelcomeEmail(String toEmail, String userName) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(senderEmail);
        message.setTo(toEmail);
        message.setCc("dhaval.ajmera0718@gmail.com");
        message.setSubject("Welcome to User Management System");

        String body = String.format(
                "Hello %s,\n\n" +
                        "You have successfuly added into Raw databse.\n\n" +
                        "Best Regards,\n" +
                        "User Management Team",
                userName);

        message.setText(body);

        try {
            javaMailSender.send(message);
            System.out.println("Welcome email sent to " + toEmail + " and CC'd to admin.");
        } catch (Exception e) {
            System.err.println("Error sending email: " + e.getMessage());
            // Log the error but don't block the user creation process
        }
    }
}
