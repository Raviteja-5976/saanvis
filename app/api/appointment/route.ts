import { NextResponse } from 'next/server';

export interface AppointmentRecord {
  id: string;
  fullName: string;
  phone: string;
  email?: string;
  preferredDate: string;
  preferredTime: string;
  concern: string;
  message?: string;
  status: 'PENDING_CONFIRMATION' | 'DOCTOR_NOTIFIED';
  createdAt: string;
}

// Mock in-memory record store (for demonstration/mock model)
const appointmentQueue: AppointmentRecord[] = [];

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, phone, email, preferredDate, preferredTime, concern, message } = body;

    if (!fullName || !phone) {
      return NextResponse.json(
        { error: 'Full name and phone number are required.' },
        { status: 400 }
      );
    }

    const appointmentId = `SAANVI-${Math.floor(100000 + Math.random() * 900000)}`;
    const createdAt = new Date().toISOString();

    const record: AppointmentRecord = {
      id: appointmentId,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email ? email.trim() : undefined,
      preferredDate: preferredDate || 'Not specified',
      preferredTime: preferredTime || 'Flexible',
      concern: concern || 'General Consultation',
      message: message ? message.trim() : undefined,
      status: 'DOCTOR_NOTIFIED',
      createdAt,
    };

    // Store in mock queue
    appointmentQueue.unshift(record);

    // 1. Mock Patient Email Message
    const mockPatientEmail = {
      to: record.email || 'patient@example.com',
      subject: `Appointment Request Received - ${record.id} | Saanvi's Clinic`,
      body: `Dear ${record.fullName},\n\nThank you for choosing Saanvi's Laser, Skin & Hair Clinic (Banjara Hills, Hyderabad).\n\nWe have received your appointment request for Dr. Sandeep G.S.S.\n\nDetails:\n- Reference ID: ${record.id}\n- Preferred Date: ${record.preferredDate}\n- Preferred Time: ${record.preferredTime}\n- Primary Concern: ${record.concern}\n\nOur clinic receptionist will contact you shortly at ${record.phone} to confirm exact time availability.\n\nWarm regards,\nSaanvi's Laser, Skin & Hair Clinic Team\nPhone: +91 98482 30000`,
    };

    // 2. Mock Doctor Record & Notification Payload
    const mockDoctorNotification = {
      doctorName: 'Dr. Sandeep G.S.S.',
      notificationType: 'NEW_APPOINTMENT_REQUEST',
      patientDetails: {
        name: record.fullName,
        contactPhone: record.phone,
        email: record.email || 'Not provided',
        requestedDate: record.preferredDate,
        requestedTime: record.preferredTime,
        medicalConcern: record.concern,
        patientNotes: record.message || 'None',
      },
      actionRequired: 'Clinic front desk to contact patient and confirm schedule',
    };

    // 3. Pre-formatted WhatsApp Direct Link & Payload
    const waText = encodeURIComponent(
      `Hello Saanvi's Clinic Team,\nI would like to request an appointment with Dr. Sandeep G.S.S.\n\nName: ${record.fullName}\nPhone: ${record.phone}\nPreferred Date: ${record.preferredDate}\nPreferred Time: ${record.preferredTime}\nConcern: ${record.concern}\nRef: ${record.id}`
    );
    const whatsappUrl = `https://wa.me/919848230000?text=${waText}`;

    console.log('[MOCK_APPOINTMENT_SYSTEM] Saved new appointment record:', record);
    console.log('[MOCK_PATIENT_EMAIL] Dispatching mock email to patient:', mockPatientEmail);
    console.log('[MOCK_DOCTOR_DESK] Dispatching record to Dr. Sandeep desk queue:', mockDoctorNotification);

    return NextResponse.json({
      success: true,
      message: 'Appointment request received successfully.',
      appointmentId,
      record,
      mockEmail: mockPatientEmail,
      mockDoctorNotification,
      whatsappUrl,
    });
  } catch (error) {
    console.error('Error processing appointment request:', error);
    return NextResponse.json(
      { error: 'Internal server error while scheduling appointment.' },
      { status: 500 }
    );
  }
}

export async function GET() {
  // Allow fetching the mock appointment queue for testing/reviewing
  return NextResponse.json({
    totalRecords: appointmentQueue.length,
    records: appointmentQueue,
  });
}
