import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-about',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './about.component.html',
    styleUrls: ['./about.component.css']
})
export class AboutComponent {
    faculty = [
        { name: 'Dr. S. K. Gupta', qualification: 'Ph.D. in Physics', subject: 'Physics', image: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' },
        { name: 'Mrs. Anjali Mehta', qualification: 'M.Sc. Mathematics', subject: 'Mathematics', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' },
        { name: 'Mr. Rahul Roy', qualification: 'M.A. English Literature', subject: 'English', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' },
        { name: 'Ms. Priya Singh', qualification: 'M.Sc. Chemistry', subject: 'Chemistry', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' }
    ];
}
