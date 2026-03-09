import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EnrollmentService } from '../shared/enrollment.service';

@Component({
    selector: 'app-courses',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './courses.component.html',
    styleUrls: ['./courses.component.css']
})
export class CoursesComponent {
    enrollmentService = inject(EnrollmentService);

    openEnrollment() {
        this.enrollmentService.open();
    }
    courses = [
        { title: 'Mathematics', class: 'Class 9-10', description: 'Comprehensive coverage of Algebra, Geometry, and Arithmetic with focus on board exams.', image: 'https://images.unsplash.com/photo-1635372722656-389f87a941b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', duration: '1 Year' },
        { title: 'Science', class: 'Class 9-10', description: 'In-depth understanding of Physics, Chemistry, and Biology through practical examples.', image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', duration: '1 Year' },
        { title: 'English', class: 'Class 6-12', description: 'Enhance your grammar, vocabulary, and writing skills for academic success.', image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', duration: '6 Months' },
        { title: 'Mathematics', class: 'Class 11-12', description: 'Advanced Calculus, Probability, and Statistics for engineering entrance prep.', image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', duration: '1 Year' },
        { title: 'Physics', class: 'Class 11-12', description: 'Master the laws of motion, electricity, and magnetism with expert guidance.', image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', duration: '1 Year' },
        { title: 'Chemistry', class: 'Class 11-12', description: 'Organic, Inorganic, and Physical Chemistry concepts simplified.', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', duration: '1 Year' }
    ];

    feeStructure = [
        { standard: '5th Standard', subjects: 'All Subjects', monthly: '₹800', yearly: '₹8,000' },
        { standard: '6th Standard', subjects: 'All Subjects', monthly: '₹900', yearly: '₹9,000' },
        { standard: '7th Standard', subjects: 'All Subjects', monthly: '₹1,000', yearly: '₹10,000' },
        { standard: '8th Standard', subjects: 'All Subjects', monthly: '₹1,200', yearly: '₹12,000' },
        { standard: '9th Standard', subjects: 'Maths, Science, English', monthly: '₹1,500', yearly: '₹15,000' },
        { standard: '10th Standard', subjects: 'Maths, Science, English', monthly: '₹1,800', yearly: '₹18,000' }
    ];
}
