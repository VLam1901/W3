import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './ProfilePage.module.css';

interface ProfilePageProps {
  name?: string;
  description?: string;
  avatarUrl?: string;
}

const ProfilePage: React.FC<ProfilePageProps> = ({
  name = "Trần Văn Lắm",
  description = "Intern Full-stack Developer với nền tảng cơ bản về phát triển web applications, có kinh nghiệm học tập và thực hành với React, Node.js và các công nghệ cloud.",
  avatarUrl = "/images/avatars/hinhCV.png"
}) => {
  return (
    <div className={styles.profileContainer}>
      <div className={styles.profileCard}>
        {/* Avatar */}
        <div className={styles.avatarContainer}>
          <Image 
            src={avatarUrl} 
            alt="Profile Avatar" 
            width={100}
            height={100}
            className={styles.avatar}
            priority
          />
        </div>
        
        {/* Name */}
        <h1 className={styles.name}>{name}</h1>
        
        {/* Description */}
        <p className={styles.description}>{description}</p>
        
        {/* Buttons */}
        <div className={styles.buttonContainer}>
          <Link href="/contact" className={styles.primaryButton}>
            Liên hệ
          </Link>
          <button className={styles.secondaryButton}>
            Xem CV
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
