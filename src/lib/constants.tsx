import React from 'react';
import { HeartPulse, Stethoscope, Video, Activity, Milk, Brain } from "lucide-react";
import type { NavLink, Service, Testimonial, FAQ, BlogPost } from "./types";

export const NAV_LINKS: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/telemedicine", label: "Telemedicine" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
];

export const SERVICES: Service[] = [
  {
    title: "General Checkups",
    summary: "Comprehensive physical exams and preventive care to keep you healthy.",
    href: "/services/general-checkups",
    icon: <Stethoscope size={28} />,
  },
  {
    title: "Specialist Consultations",
    summary: "Expert advice and treatment plans from our network of specialized doctors.",
    href: "/services/specialist-consultations",
    icon: <HeartPulse size={28} />,
  },
  {
    title: "Telemedicine Services",
    summary: "Consult with Dr. Raja from the comfort of your home through secure video calls.",
    href: "/services/telemedicine-services",
    icon: <Video size={28} />,
  },
    {
    title: "Chronic Disease Management",
    summary: "Ongoing support and care for managing long-term health conditions effectively.",
    href: "/services",
    icon: <Activity size={28} />,
  },
  {
    title: "Nutritional Counseling",
    summary: "Personalized dietary advice to help you achieve your health and wellness goals.",
    href: "/services",
    icon: <Milk size={28} />,
  },
  {
    title: "Mental Health Support",
    summary: "Confidential counseling and support for your mental and emotional well-being.",
    href: "/services",
    icon: <Brain size={28} />,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Sarah L.",
    quote: "Dr. Raja is the most caring and attentive doctor I've ever had. She truly listens and provides excellent care.",
  },
  {
    name: "Michael B.",
    quote: "The online appointment system is so easy to use, and the telemedicine consultations are incredibly convenient. Highly recommend!",
  },
  {
    name: "Jessica P.",
    quote: "A wonderful clinic with a professional and friendly staff. I always feel well taken care of here.",
  },
];

export const FAQS: FAQ[] = [
    {
        question: "What are your clinic hours?",
        answer: "Our clinic is open Monday to Friday from 9:00 AM to 5:00 PM. We are closed on weekends and public holidays."
    },
    {
        question: "How can I book an appointment?",
        answer: "You can book an appointment online through our website's booking page, or by calling our clinic directly during business hours."
    },
    {
        question: "What insurance plans do you accept?",
        answer: "We accept most major insurance plans. Please visit our 'Insurance' page or contact our office to verify if your plan is accepted."
    },
    {
        question: "Do I need a referral to see a specialist?",
        answer: "This depends on your insurance plan. Some plans require a referral from a primary care physician. We recommend checking with your insurance provider."
    },
    {
        question: "What is your policy on cancellations and no-shows?",
        answer: "We understand that plans can change. Please notify us at least 24 hours in advance to cancel or reschedule your appointment to avoid a cancellation fee."
    },
    {
        question: "How does a telemedicine consultation work?",
        answer: "Once you book a telemedicine appointment, you will receive a confirmation email with a secure link to join a video call with Dr. Raja at your scheduled time. All you need is a device with a camera and internet connection."
    }
];

export const BLOG_POSTS: BlogPost[] = [
    {
        slug: "healthy-lifestyle-tips",
        title: "5 Simple Tips for a Healthier Lifestyle",
        summary: "Discover five easy-to-implement tips that can make a big difference in your overall health and well-being.",
        author: "Dr. Priya Raja",
        date: "2024-05-15",
        imageUrl: "https://picsum.photos/1200/600",
        authorImageUrl: "https://picsum.photos/id/237/40/40"
    },
    {
        slug: "understanding-your-checkup",
        title: "What to Expect During Your Annual Checkup",
        summary: "An annual checkup is a cornerstone of preventive care. Learn what it involves and how to prepare for your next visit.",
        author: "Dr. Priya Raja",
        date: "2024-05-01",
        imageUrl: "https://picsum.photos/1200/600",
        authorImageUrl: "https://picsum.photos/id/237/40/40"
    }
];
