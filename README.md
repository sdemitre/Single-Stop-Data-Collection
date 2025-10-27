# Single Stop Data Collection - NYS Marketplace

A comprehensive client management system for New York State Marketplace insurance navigators and enrollment specialists.

## Overview

This web application provides a complete solution for managing client enrollment data, tracking follow-ups, and coordinating referrals within the NYS Marketplace Single Stop program. It includes all required data fields and functionality for comprehensive client case management.

## Features

### 🎯 **Dashboard Overview**
- Real-time statistics on client enrollment and case management
- Visual charts showing insurance type distribution and enrollment trends
- Recent client activity tracking
- Key performance indicators for navigators

### 👥 **Client Database Management**
- Comprehensive client information storage and retrieval
- Advanced filtering by insurance type, follow-up status, and navigator
- Search functionality by name, SSN, or address
- Complete demographic and insurance information tracking

### 📝 **Client Data Entry Form**
- **Personal Information**: Name, SSN (last 4), gender, marital status
- **Address Information**: Complete residential address
- **Insurance Coverage**: Medicaid, Medicare, Private, Employer-sponsored
- **Financial Details**: Annual income and number of dependents
- **Federal Program Eligibility**: SNAP, WIC, TANF, LIHEAP, SSI, etc.
- **Navigator Information**: Name and license number tracking
- **Follow-up Management**: Requirements, dates, and reasons
- **Referral Tracking**: Cases referred to other navigators or departments

### 📅 **Follow-up Management**
- Track clients requiring follow-up assistance
- Schedule and reschedule follow-up appointments
- Document specific follow-up requirements and reasons
- Monitor completion status and outcomes

### 🔄 **Referral Coordination**
- Track cases referred to specialized navigators or departments
- Document referral reasons and destination services
- Monitor referral status and outcomes
- Coordinate care between different service providers

## Data Fields Included

### Client Demographics
- Full name
- Last 4 digits of Social Security Number
- Gender (Male, Female, Other, Prefer not to say)
- Marital status (Single, Married, Divorced, Widowed, Separated)
- Complete residential address

### Insurance Information
- Medicaid coverage status
- Medicare enrollment
- Private insurance coverage
- Employer-sponsored insurance
- Multiple insurance type tracking

### Financial Information
- Annual household income
- Number of dependents
- Federal program eligibility and participation

### Case Management
- Navigator name and license number
- Date form created
- Follow-up requirements and scheduling
- Referral tracking and coordination
- Case notes and special circumstances

## Mock Data

The system includes **20 comprehensive client entries** with realistic data:

### Sample Client Profiles:
1. **Jennifer Martinez** - Albany, NY - Medicaid recipient with follow-up needed for incomplete documentation
2. **Robert Thompson** - Buffalo, NY - Employer-sponsored insurance, no follow-up required
3. **Maria Rodriguez** - Rochester, NY - Dual Medicare/Medicaid eligibility with complex case referral
4. **James Wilson** - Syracuse, NY - Private insurance enrollment completed
5. **Lisa Chen** - New York, NY - Single mother with Medicaid and multiple federal programs
6. **Michael Brown** - Utica, NY - Widowed Medicare recipient requiring supplement plan assistance
7. **Amanda Davis** - Poughkeepsie, NY - Family with mixed employer/Medicaid coverage
8. **Carlos Gonzalez** - Yonkers, NY - SSI recipient with pending disability determination
9. **Susan Miller** - Schenectady, NY - Private insurance with premium tax credit exploration
10. **David Johnson** - Troy, NY - Family with employer coverage, no additional needs

...and 10 additional diverse client profiles covering various insurance scenarios, income levels, family situations, and case complexity levels.

### Navigator Profiles:
- **Sarah Johnson** (License: NYS-NAV-2024-001234)
- **Michael Davis** (License: NYS-NAV-2024-005678)
- **Maria Rodriguez** (License: NYS-NAV-2024-009012)
- **James Wilson** (License: NYS-NAV-2024-003456)

## Technical Features

### Frontend Technologies
- **HTML5** - Semantic structure with accessibility features
- **CSS3** - Professional healthcare/insurance industry styling
- **JavaScript (ES6+)** - Interactive functionality and data management
- **Chart.js** - Data visualization for dashboard analytics
- **Font Awesome** - Professional medical and administrative icons

### Interactive Functionality
- **Real-time Filtering** - Filter clients by multiple criteria simultaneously
- **Search Capability** - Search by name, SSN, or address
- **Form Validation** - Comprehensive client data validation
- **Dynamic Forms** - Conditional form sections based on user selections
- **Dashboard Analytics** - Live statistics and trend visualization
- **Status Tracking** - Follow-up and referral status management

### Data Management
- **Client Database** - Complete client information storage
- **Follow-up Tracking** - Schedule and manage client follow-ups
- **Referral Coordination** - Track cases referred to other services
- **Navigator Assignment** - Automatic license number population
- **Date Tracking** - Form creation and update timestamps

## Usage Instructions

### For Insurance Navigators:

#### Adding New Clients:
1. Navigate to **"Add Client"** section
2. Complete all required fields (*marked with asterisk)
3. Select appropriate insurance types
4. Enter financial and demographic information
5. Choose navigator from dropdown (license auto-populates)
6. Mark follow-up requirements if needed
7. Document any referrals to other services
8. Submit form to save client information

#### Managing Existing Clients:
1. Use **"Client Database"** to view all clients
2. Apply filters to find specific client groups
3. Use search to locate individual clients
4. Click "View" for detailed client information
5. Click "Edit" to modify client data

#### Follow-up Management:
1. Navigate to **"Follow-ups"** section
2. Review clients requiring attention
3. Click "Complete" when follow-up is finished
4. Click "Reschedule" to change follow-up dates
5. Monitor pending follow-up queue

#### Referral Tracking:
1. Navigate to **"Referrals"** section
2. Monitor all active referrals
3. Track referral destinations and reasons
4. Coordinate with receiving services

### Dashboard Monitoring:
- **Total Clients** - Complete client count
- **Pending Follow-ups** - Clients requiring attention
- **Active Referrals** - Cases referred to other services
- **Daily Enrollments** - New clients enrolled today

## Data Security & Privacy

- SSN information limited to last 4 digits only
- Client information stored locally for demonstration
- Professional data handling protocols followed
- HIPAA-compliant design principles implemented

## System Requirements

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection for external libraries
- No server-side requirements (runs locally)
- Responsive design works on desktop, tablet, and mobile

## Professional Features

- **Healthcare Industry Color Scheme** - Blue and teal medical palette
- **Clean Data Tables** - Easy-to-read client information display
- **Status Indicators** - Color-coded badges for quick status identification
- **Professional Forms** - Comprehensive data entry with validation
- **Dashboard Analytics** - Visual representation of program statistics
- **Responsive Design** - Works across all device types

## Future Enhancements

This system is designed for expansion with:
- Database integration (SQL Server, PostgreSQL)
- User authentication and role-based access
- Advanced reporting and analytics
- Integration with NYS Marketplace APIs
- Document upload and management
- Automated follow-up reminders
- Advanced referral workflow management
- Audit trail and compliance reporting

---

**New York State Marketplace**  
**Single Stop Data Collection System**  
*Comprehensive client management for insurance navigators*

**Support Contact:**
- Phone: 1-855-355-5777
- Email: support@nystateofhealth.ny.gov

*This is a demonstration system with mock data for training and development purposes.*