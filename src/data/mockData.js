import { MdPeople, MdDescription, MdEventAvailable, MdCheckCircle, MdBusinessCenter } from 'react-icons/md';

export const mockDatabase = {
  '2023-2024': {
    stats: [
      { title: 'Eligible Students', count: '1,250', growth: '+5%', icon: MdPeople, colorClass: 'bg-blue-500 text-white' },
      { title: 'Applied', count: '1,100', growth: '+12%', icon: MdDescription, colorClass: 'bg-purple-500 text-white' },
      { title: 'Interview schedule', count: '450', growth: '+8%', icon: MdEventAvailable, colorClass: 'bg-orange-500 text-white' },
      { title: 'Selected', count: '320', growth: '+15%', icon: MdCheckCircle, colorClass: 'bg-green-500 text-white' },
      { title: 'Joined', count: '280', growth: '+20%', icon: MdBusinessCenter, colorClass: 'bg-teal-500 text-white' },
    ],
    pipeline: [
      { value: 1250, name: 'Eligible', fill: '#36bed6ff' },
      { value: 1100, name: 'Applied', fill: '#6366f1' },
      { value: 450, name: 'Interview', fill: '#8b5cf6' },
      { value: 320, name: 'Selected', fill: '#10b92cff' },
      { value: 280, name: 'Joined', fill: '#059669' },
    ],
    trends: [
      { month: 'Jan', placement: 40, target: 50 },
      { month: 'Feb', placement: 65, target: 55 },
      { month: 'Mar', placement: 85, target: 70 },
      { month: 'Apr', placement: 110, target: 90 },
      { month: 'May', placement: 145, target: 110 },
      { month: 'Jun', placement: 180, target: 140 },
      { month: 'Jul', placement: 280, target: 180 },
    ],
    rate: [
      { name: 'Joined', value: 280, color: '#10b981' },
      { name: 'Selected', value: 40, color: '#3b82f6' },
      { name: 'In Process', value: 300, color: '#f59e0bff' },
      { name: 'Not Placed', value: 630, color: '#ef4444' },
    ],
    companies: [
      { name: 'TCS', hired: 145, openJobs: 50, logo: 'T' },
      { name: 'Infosys', hired: 120, openJobs: 30, logo: 'I' },
      { name: 'Wipro', hired: 90, openJobs: 45, logo: 'W' },
      { name: 'Accenture', hired: 85, openJobs: 60, logo: 'A' },
      { name: 'Cognizant', hired: 70, openJobs: 25, logo: 'C' },
       { name: 'Artlysoft', hired: 45, openJobs: 30, logo: 'A' },
      
    ],
    activities: [
      { name: 'Rahul Sharma', company: 'TCS', role: 'Software Engineer', status: 'Selected', time: '2 hours ago' },
      { name: 'Priya Patel', company: 'Infosys', role: 'Frontend Developer', status: 'Interview', time: '4 hours ago' },
      { name: 'Amit Kumar', company: 'Amazon', role: 'SDE-1', status: 'Applied', time: '5 hours ago' },
      { name: 'Neha Gupta', company: 'Wipro', role: 'Data Analyst', status: 'Rejected', time: '1 day ago' },
      { name: 'Rohan Singh', company: 'Accenture', role: 'System Engineer', status: 'Selected', time: '3 day ago' },
      { name: 'manisha ', company: 'capgemini', role: 'angular developer', status: 'Applied', time: '5 day ago' },
       { name: 'Aravind ', company: 'Artlysoft', role: 'Backend developer', status: 'Selected', time: '4 day ago' },
       { name: 'poornima ', company: 'Dsglobal', role: 'graphic designer', status: 'Rejected', time: '2 day ago' },
        { name: 'kani ', company: 'cognizant', role: 'Full stack developer', status: 'Selected', time: '3 day ago' },
    ],
    interviews: [
      { student: 'Sneha Reddy', company: 'Google', date: 'Oct 24', time: '10:00 AM', mode: 'Online' },
      { student: 'Vikram Mehta', company: 'Microsoft', date: 'Oct 24', time: '11:30 AM', mode: 'Offline' },
      { student: 'Anjali Verma', company: 'Cognizant', date: 'Oct 25', time: '09:00 AM', mode: 'Online' },
      { student: 'Karan Patel', company: 'TCS', date: 'Oct 25', time: '02:00 PM', mode: 'Offline' },
    ],
    notifications: [
      { title: 'TCS Placement Drive', desc: 'Drive scheduled for 25th Oct. 150 students eligible.', time: '10 mins ago', type: 'info' },
      { title: 'Offer Letters Released', desc: 'Infosys has released offer letters for 45 selected students.', time: '1 hr ago', type: 'success' },
      { title: 'Interview Cancellation', desc: 'Wipro drive for tomorrow has been postponed.', time: '3 hrs ago', type: 'warning' },
    ],
    placementPercentage: '25.6%'
  },
  '2022-2023': {
    stats: [
      { title: 'Eligible Students', count: '1,050', growth: '+2%', icon: MdPeople, colorClass: 'bg-blue-500 text-white' },
      { title: 'Applied', count: '980', growth: '+5%', icon: MdDescription, colorClass: 'bg-purple-500 text-white' },
      { title: 'Interview Scheduled', count: '850', growth: '+10%', icon: MdEventAvailable, colorClass: 'bg-orange-500 text-white' },
      { title: 'Selected', count: '720', growth: '+25%', icon: MdCheckCircle, colorClass: 'bg-green-500 text-white' },
      { title: 'Joined', count: '700', growth: '+30%', icon: MdBusinessCenter, colorClass: 'bg-teal-500 text-white' },
    ],
    pipeline: [
      { value: 1050, name: 'Eligible', fill: '#3b82f6' },
      { value: 980, name: 'Applied', fill: '#6366f1' },
      { value: 850, name: 'Interview', fill: '#8b5cf6' },
      { value: 720, name: 'Selected', fill: '#10b981' },
      { value: 700, name: 'Joined', fill: '#059669' },
    ],
    trends: [
      { month: 'Jan', placement: 100, target: 80 },
      { month: 'Feb', placement: 250, target: 200 },
      { month: 'Mar', placement: 380, target: 350 },
      { month: 'Apr', placement: 500, target: 450 },
      { month: 'May', placement: 600, target: 550 },
      { month: 'Jun', placement: 680, target: 650 },
      { month: 'Jul', placement: 700, target: 750 },
    ],
    rate: [
      { name: 'Joined', value: 700, color: '#10b981' },
      { name: 'Selected', value: 20, color: '#3b82f6' },
      { name: 'In Process', value: 50, color: '#f59e0bff' },
      { name: 'Not Placed', value: 280, color: '#ef4444' },
    ],
    companies: [
      { name: 'Amazon', hired: 150, openJobs: 0, logo: 'A' },
      { name: 'Microsoft', hired: 80, openJobs: 0, logo: 'M' },
      { name: 'Google', hired: 50, openJobs: 0, logo: 'G' },
      { name: 'TCS', hired: 250, openJobs: 0, logo: 'T' },
      { name: 'Infosys', hired: 170, openJobs: 0, logo: 'I' },
    ],
    activities: [
      { name: 'John Doe', company: 'Amazon', role: 'SDE-1', status: 'Joined', time: '2 months ago' },
      { name: 'Jane Smith', company: 'Google', role: 'Frontend Engineer', status: 'Joined', time: '3 months ago' },
      { name: 'Samuel Lee', company: 'Microsoft', role: 'Backend Engineer', status: 'Joined', time: '4 months ago' },
    ],
    interviews: [
      // No upcoming interviews for past batch
    ],
    notifications: [
      { title: 'Batch Completed', desc: 'Placement drive for 2022-2023 batch has concluded successfully.', time: '5 months ago', type: 'success' },
    ],
    placementPercentage: '68.5%'
  }
};

export const fetchDashboardData = (year) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockDatabase[year]);
    }, 600); // Simulate network latency
  });
};
