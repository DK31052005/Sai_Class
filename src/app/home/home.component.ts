import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-home',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.css']
})
export class HomeComponent {
    highlights = [
        { icon: 'fa-chalkboard-teacher', title: 'Expert Tutors', description: 'Learn from highly qualified and experienced educators.' },
        { icon: 'fa-clock', title: 'Flexible Timing', description: 'Choose batches that fit your schedule comfortably.' },
        { icon: 'fa-user-graduate', title: 'Proven Results', description: 'Consistently producing toppers with our focused approach.' },
        { icon: 'fa-book-open', title: 'Comprehensive Material', description: 'Get access to curated study notes and practice papers.' }
    ];

    courses = [
        { title: 'Mathematics', class: 'Class 9-12', description: 'Master Algebra, Geometry, and Calculus with ease.', image: 'https://images.unsplash.com/photo-1635372722656-389f87a941b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
        { title: 'Science', class: 'Class 9-10', description: 'Explore Physics, Chemistry, and Biology through experiments.', image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
        { title: 'English', class: 'Class 6-12', description: 'Improve grammar, literature, and communication skills.', image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    ];

    testimonials = [
        { name: 'Aditi Rao', role: 'Student, Class 10', quote: 'Sai_Class helped me score 95% in my boards. The teachers are incredibly supportive!', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' },
        { name: 'Rahul Verma', role: 'Parent', quote: 'I have seen a remarkable improvement in my son’s confidence and grades.', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' },
        { name: 'Sneha Gupta', role: 'Student, Class 12', quote: 'The study material and test series are top-notch. Highly recommended!', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' }
    ];

    galleryImages = [
        'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', // Library
        'https://images.unsplash.com/photo-1580582932707-520aed937b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', // Classroom
        'https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', // Science Lab
        'https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', // Student Discussion (New)
        'https://images.unsplash.com/photo-1593642532400-2682810df593?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', // Computer Lab (New)
        'https://images.unsplash.com/photo-1627556592933-ffe99c1cd9eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'  // Success/Graduation (New)
    ];

    toppers = [
        { name: 'Riya Sharma', class: 'Class 10', percentage: '98.5%', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' },
        { name: 'Arjun Das', class: 'Class 12 (Science)', percentage: '97.2%', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' },
        { name: 'Kavya Singh', class: 'Class 12 (Maths)', percentage: '99.0%', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' },
        { name: 'Ishaan Gupta', class: 'Class 10', percentage: '96.8%', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' }
    ];

    faqs = [
        { question: 'What is the batch size?', answer: 'We maintain a small batch size of 15-20 students to ensure individual attention.', open: false },
        { question: 'Do you provide study materials?', answer: 'Yes, we provide comprehensive study notes, worksheets, and previous year question papers.', open: false },
        { question: 'Is there a demo class available?', answer: 'Absolutely! You can book a free demo class for any subject before enrolling.', open: false },
        { question: 'How do you track student progress?', answer: 'We conduct weekly tests and provide a detailed monthly report to parents.', open: false }
    ];

    toggleFaq(index: number) {
        this.faqs[index].open = !this.faqs[index].open;
    }
}
