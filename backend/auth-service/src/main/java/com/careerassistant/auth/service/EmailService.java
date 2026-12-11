
package com.careerassistant.auth.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private final JavaMailSender mailSender;

    @Value("${spring.mail.username}")
    private String senderEmail;

    @Value("${app.base-url:http://localhost:8080}")
    private String baseUrl;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void sendVerificationEmail(
            String recipientEmail,
            String verificationToken) {

        String verificationLink =
                baseUrl + "/api/auth/verify?token=" + verificationToken;

        SimpleMailMessage message = new SimpleMailMessage();

        message.setFrom(senderEmail);
        message.setTo(recipientEmail);

        message.setSubject(
                "Verify your AI Career Assistant account"
        );

        message.setText(
                "Hello,\n\n" +
                "Thank you for registering with AI Career Assistant.\n\n" +
                "Please verify your email using the link below:\n\n" +
                verificationLink + "\n\n" +
                "This link expires in 15 minutes.\n\n" +
                "If you did not create this account, you can ignore this email.\n\n" +
                "Regards,\n" +
                "AI Career Assistant Team"
        );

        mailSender.send(message);
    }
}
