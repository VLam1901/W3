import React from 'react';
import Link from 'next/link';
import styles from './ContactPage.module.css';

interface ContactInfo {
  name: string;
  address: string;
  phone: string;
  email: string;
  workingHours: string;
}

interface ContactPageProps {
  contactInfo?: ContactInfo;
}

const ContactPage: React.FC<ContactPageProps> = ({
  contactInfo = {
    name: "Trần Văn Lắm",
    address: "23 Tô Hiến Thành, An Khánh, Cần Thơ, Việt Nam",
    phone: "+84 769 333 363",
    email: "tvl19012004@gmail.com",
    workingHours: "Thứ 2 - Thứ 6: 8:00 - 17:30 | Thứ 7: 8:00 - 12:00"
  }
}) => {
  return (
    <div className={styles.contactContainer}>
      <div className={styles.contactCard}>
        {/* Header */}
        <div className={styles.header}>
          <Link href="/" className={styles.backButton}>
            ← Quay lại
          </Link>
          <h1 className={styles.title}>Thông tin liên hệ</h1>
        </div>

        {/* Contact Information */}
        <div className={styles.contactInfo}>
          <div className={styles.infoItem}>
            <div className={styles.iconContainer}>
              <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </div>
            <div className={styles.infoContent}>
              <h3 className={styles.infoLabel}>Tên cá nhân</h3>
              <p className={styles.infoValue}>{contactInfo.name}</p>
            </div>
          </div>

          <div className={styles.infoItem}>
            <div className={styles.iconContainer}>
              <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <div className={styles.infoContent}>
              <h3 className={styles.infoLabel}>Địa chỉ</h3>
              <p className={styles.infoValue}>{contactInfo.address}</p>
            </div>
          </div>

          <div className={styles.infoItem}>
            <div className={styles.iconContainer}>
              <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </div>
            <div className={styles.infoContent}>
              <h3 className={styles.infoLabel}>Số điện thoại</h3>
              <p className={styles.infoValue}>
                <a href={`tel:${contactInfo.phone}`} className={styles.contactLink}>
                  {contactInfo.phone}
                </a>
              </p>
            </div>
          </div>

          <div className={styles.infoItem}>
            <div className={styles.iconContainer}>
              <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </div>
            <div className={styles.infoContent}>
              <h3 className={styles.infoLabel}>Email</h3>
              <p className={styles.infoValue}>
                <a href={`mailto:${contactInfo.email}`} className={styles.contactLink}>
                  {contactInfo.email}
                </a>
              </p>
            </div>
          </div>

          <div className={styles.infoItem}>
            <div className={styles.iconContainer}>
              <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12,6 12,12 16,14"/>
              </svg>
            </div>
            <div className={styles.infoContent}>
              <h3 className={styles.infoLabel}>Giờ làm việc</h3>
              <p className={styles.infoValue}>{contactInfo.workingHours}</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className={styles.actionButtons}>
          <a href={`tel:${contactInfo.phone}`} className={styles.callButton}>
            <svg className={styles.buttonIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            Gọi ngay
          </a>
          <a href={`mailto:${contactInfo.email}`} className={styles.emailButton}>
            <svg className={styles.buttonIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
            Gửi email
          </a>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
