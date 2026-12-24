import { Component, OnInit, inject, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-popup',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './popup.component.html',
  styleUrl: './popup.component.scss'
})
export class PopupComponent implements OnInit 
{
  private fb = inject(FormBuilder);
  private platformId = inject(PLATFORM_ID);

  isOpen = signal(false);
  isSubmitted = signal(false);

  newsletterForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]]
  });

  ngOnInit(): void {
    // Ensure code only runs in the browser (prevents SSR errors)
    if (isPlatformBrowser(this.platformId)) 
    {
      localStorage.setItem('newsletter_dismissed', '')
      const hasSeenPopup = localStorage.getItem('newsletter_dismissed');
      
      if(!hasSeenPopup) 
      {
        // Delay popup by 2 seconds for better UX
        setTimeout(() => {
          this.isOpen.set(true);
        }, 2000);
      }
    }
  }

  onSubmit(): void 
  {
    if (this.newsletterForm.valid) 
    {
      console.log('Subscribed email:', this.newsletterForm.value.email);
      // TODO: Call your API service here
      
      this.isSubmitted.set(true);
      localStorage.setItem('newsletter_dismissed', 'false');

      setTimeout(() => this.close(), 1500);
    }
  }

  close(): void 
  {
    this.isOpen.set(false);
    if (isPlatformBrowser(this.platformId)) 
    {
      localStorage.setItem('newsletter_dismissed', 'true');
      setTimeout(() => {
        localStorage.setItem('newsletter_dismissed', '')
      })
    }
  }
}
