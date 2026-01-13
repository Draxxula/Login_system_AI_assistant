import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-chatbot',
  templateUrl: './chatbot.component.html',
  styleUrls: ['./chatbot.component.css'],
})
export class ChatbotComponent {
  userInput: string = '';
  messages: { text: string, self: boolean }[] = [
    { text: 'Hello ✌️ How can I help you today?', self: false }
  ];

  // Note: For production, move keys to environment files
  private apiKey: string = 'AIzaSyAf7oJoVrgwPk1FwZKnGP6pTkV3y55XY6Y';
  private apiUrl: string = `https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent?key=${this.apiKey}`;

  constructor(private http: HttpClient) {}

  sendMessage() {
    if (!this.userInput.trim()) return;

    const userMsg = this.userInput;
    this.messages.push({ text: userMsg, self: true });
    this.userInput = '';

    const body = {
      contents: [{ parts: [{ text: userMsg }] }]
    };

    this.http.post<any>(this.apiUrl, body).subscribe({
      next: (data) => {
        if (data.candidates && data.candidates[0].content.parts[0].text) {
          this.messages.push({ text: data.candidates[0].content.parts[0].text, self: false });
        }
      },
      error: (err) => {
        this.messages.push({ text: 'Error: ' + err.message, self: false });
      }
    });
  }
}