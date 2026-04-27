import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CodeExecutionService } from '../../services/code-execution.service';

@Component({
  selector: 'app-code-editor',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './code-editor.component.html'
})
export class CodeEditorComponent {
  language = 'python';
  code = 'print("Hello World!")';
  stdin = '';
  output = '';
  isLoading = false;

  languages = ['python', 'javascript', 'java', 'cpp', 'c', 'go'];

  constructor(private codeService: CodeExecutionService, private cdr: ChangeDetectorRef) {}

  runCode() {
    this.isLoading = true;
    this.output = '';
    this.codeService.runCode(this.language, this.code, this.stdin).subscribe({
      next: (result) => {
        const parsed = typeof result === 'string' ? JSON.parse(result) : result;
        this.output = parsed.stdout || parsed.stderr || parsed.exception || 'No output';
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.output = 'Error: ' + err.message;
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }
}