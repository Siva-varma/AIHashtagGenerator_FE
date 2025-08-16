import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { PostsService, PostResponse } from '../../services/posts.service';
import { ThemeService } from '../../services/theme.service';
import { FireworksService } from '../../services/fireworks.service';

@Component({
  selector: 'app-posts',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './posts.component.html',
  styleUrls: ['./posts.component.scss'],
})
export class PostsComponent implements OnInit, OnDestroy {
  selectedFile: File | null = null;
  isUploading = false;
  hashtags: string[] = [];
  captions: string[] = [];
  errorMessage = '';
  dragOver = false;
  fileUrl: string | null = null;
  copiedStates: { [key: string]: boolean } = {};
  generationCompleted = false;

  constructor(
    private authService: AuthService,
    private postsService: PostsService,
    private router: Router,
    public themeService: ThemeService,
    private fireworksService: FireworksService
  ) {}

  ngOnInit(): void {
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/login']);
    }
  }

  onFileSelected(event: any): void {
    const files = Array.from(event.target.files) as File[];
    if (files.length > 0) {
      this.addFile(files[0]);
    }
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.dragOver = true;
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.dragOver = false;
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.dragOver = false;

    const files = Array.from(event.dataTransfer?.files || []);
    if (files.length > 0) {
      this.addFile(files[0]);
    }
  }

  private addFile(file: File): void {
    if (file.type.startsWith('image/')) {
      // Clear previous file
      this.clearFile();

      this.selectedFile = file;
      this.fileUrl = URL.createObjectURL(file);
    }
  }

  removeFile(): void {
    this.clearFile();
  }

  private clearFile(): void {
    if (this.fileUrl) {
      URL.revokeObjectURL(this.fileUrl);
    }
    this.selectedFile = null;
    this.fileUrl = null;
  }

  uploadImages(): void {
    if (!this.selectedFile) {
      this.errorMessage = 'Please select an image';
      return;
    }

    this.isUploading = true;
    this.errorMessage = '';
    this.hashtags = [];
    this.captions = [];
    this.generationCompleted = false;

    this.postsService.uploadImage([this.selectedFile]).subscribe({
      next: (response: PostResponse) => {
        this.isUploading = false;
        this.hashtags = response.hashtags || [];
        this.captions = response.captions || [];
        this.generationCompleted = true;

        // Trigger fireworks celebration with a small delay
        setTimeout(() => {
          this.fireworksService.celebrate();
        }, 500);

        // Reset generation completed state after 3 seconds
        setTimeout(() => {
          this.generationCompleted = false;
        }, 3000);
      },
      error: (error) => {
        this.isUploading = false;
        this.errorMessage =
          error.error?.message ||
          'Failed to generate hashtags. Please try again.';
      },
    });
  }

  copyToClipboard(
    text: string,
    type: string,
    index?: number,
    event?: MouseEvent
  ): void {
    const key = `${type}-${index !== undefined ? index : 'all'}`;

    navigator.clipboard.writeText(text).then(() => {
      // Set copied state
      this.copiedStates[key] = true;

      // Trigger copy burst animation at click position
      if (event) {
        this.fireworksService.createCopyBurst(event.clientX, event.clientY);
      }

      // Reset after 2 seconds
      setTimeout(() => {
        this.copiedStates[key] = false;
      }, 2000);
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  getFileUrl(): string {
    return this.fileUrl || '';     
  }

  ngOnDestroy(): void {
    // Clean up object URL to prevent memory leaks
    if (this.fileUrl) {
      URL.revokeObjectURL(this.fileUrl);
    }
  }

  isCopied(type: string, index?: number): boolean {
    const key = `${type}-${index !== undefined ? index : 'all'}`;
    return this.copiedStates[key] || false;
  }

  getCopyButtonText(type: string, index?: number): string {
    const key = `${type}-${index !== undefined ? index : 'all'}`;
    return this.copiedStates[key]
      ? 'Copied!'
      : `Copy ${type}${index !== undefined ? ` ${index + 1}` : ' all'}`;
  }

  testFireworks(): void {
    // Trigger fireworks celebration for testing
    this.fireworksService.celebrate();

    // Also trigger the success state for visual feedback
    this.generationCompleted = true;
    setTimeout(() => {
      this.generationCompleted = false;
    }, 3000);
  }
}
