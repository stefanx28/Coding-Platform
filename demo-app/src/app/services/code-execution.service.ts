import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CodeExecutionService {
  private apiUrl = 'http://localhost:8080/run';

  constructor(private http: HttpClient) {}

 runCode(language: string, code: string, stdin: string = ''): Observable<any> {
  const extMap: Record<string, string> = {
    python: 'py',
    javascript: 'js',
    java: 'java',
    cpp: 'cpp',
    c: 'c',
    go: 'go'
  };

  const ext = extMap[language] ?? language;

  return this.http.post(this.apiUrl, {
    language,
    stdin,
    files: [{ name: `main.${ext}`, content: code }]
  });
}
}