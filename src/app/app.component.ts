import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface User {
  id: number;
  name: string;
  email: string;
  bio: string;
  avatar: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'قائمة ملفات المستخدمين';
  users: User[] = [];
  isLoading = false;
  error = '';

  private apiUrl = 'http://localhost:3001/api/users';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.isLoading = true;
    this.error = '';

    this.http.get<{success: boolean, data: User[]}>(this.apiUrl).subscribe({
      next: (response) => {
        if (response.success) {
          this.users = response.data;
        }
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading users:', error);
        this.error = 'حدث خطأ في تحميل بيانات المستخدمين';
        this.isLoading = false;
      }
    });
  }

  refreshUsers() {
    this.loadUsers();
  }
}
