'use client';

import { useState, FormEvent } from 'react';
import toast from 'react-hot-toast';

type FormFields = {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  country: string;
  visaType: string;
  appointmentDay: string;
  partsOfDay: string;
  appointmentDate: string;
  appointmentTime: string;
};

type FormErrors = Partial<Record<keyof FormFields, string>>;

const EMPTY_FORM: FormFields = {
  firstName: '',
  lastName: '',
  email: '',
  phoneNumber: '',
  country: '',
  visaType: '',
  appointmentDay: '',
  partsOfDay: '',
  appointmentDate: '',
  appointmentTime: '',
};

function validate(data: FormFields): FormErrors {
  const errors: FormErrors = {};

  if (!data.firstName.trim()) {
    errors.firstName = 'First name is required.';
  } else if (!/^[A-Za-z\s'-]+$/.test(data.firstName.trim())) {
    errors.firstName = 'First name must contain letters only.';
  }

  if (!data.lastName.trim()) {
    errors.lastName = 'Last name is required.';
  } else if (!/^[A-Za-z\s'-]+$/.test(data.lastName.trim())) {
    errors.lastName = 'Last name must contain letters only.';
  }

  if (!data.email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!data.phoneNumber.trim()) {
    errors.phoneNumber = 'Phone number is required.';
  } else if (!/^\+?[\d\s\-().]{7,20}$/.test(data.phoneNumber.trim())) {
    errors.phoneNumber = 'Please enter a valid phone number.';
  }

  if (!data.country) errors.country = 'Please select a country.';
  if (!data.visaType) errors.visaType = 'Please select a visa type.';
  if (!data.appointmentDay) errors.appointmentDay = 'Please select an appointment day.';
  if (!data.partsOfDay) errors.partsOfDay = 'Please select a part of the day.';

  if (!data.appointmentDate) {
    errors.appointmentDate = 'Appointment date is required.';
  } else {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (new Date(data.appointmentDate) < today) {
      errors.appointmentDate = 'Appointment date cannot be in the past.';
    }
  }

  if (!data.appointmentTime) errors.appointmentTime = 'Appointment time is required.';

  return errors;
}

export default function AppointmentForm() {
  const [formData, setFormData] = useState<FormFields>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    const updated = { ...formData, [name]: value };
    setFormData(updated);
    // Clear the error for this field as soon as the user corrects it
    if (submitted) {
      setErrors(validate(updated));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);

    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast.success('Appointment submitted successfully! Confirmation email has been sent.');
        setFormData(EMPTY_FORM);
        setErrors({});
        setSubmitted(false);
      } else {
        const errorData = await response.json();
        toast.error(errorData.error || 'Failed to send email');
      }
    } catch (error) {
      console.error('Submission error:', error);
      toast.error('Error submitting appointment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (field: keyof FormFields) =>
    `w-full px-4 py-2 border rounded-md focus:ring-blue-500 focus:border-blue-500 outline-none ${
      errors[field] ? 'border-red-500 bg-red-50' : 'border-gray-300'
    }`;

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Appointment Form</h1>

        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          {/* First Name and Last Name */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                First name:
              </label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                placeholder="First Name"
                value={formData.firstName}
                onChange={handleInputChange}
                className={inputClass('firstName')}
              />
              {errors.firstName && (
                <p className="mt-1 text-sm text-red-600">{errors.firstName}</p>
              )}
            </div>
            <div>
              <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                Last name:
              </label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={handleInputChange}
                className={inputClass('lastName')}
              />
              {errors.lastName && (
                <p className="mt-1 text-sm text-red-600">{errors.lastName}</p>
              )}
            </div>
          </div>

          {/* Email and Phone Number */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email:
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleInputChange}
                className={inputClass('email')}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">{errors.email}</p>
              )}
            </div>
            <div>
              <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700 mb-2">
                Phone number:
              </label>
              <input
                type="tel"
                id="phoneNumber"
                name="phoneNumber"
                placeholder="Phone Number"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                className={inputClass('phoneNumber')}
              />
              {errors.phoneNumber && (
                <p className="mt-1 text-sm text-red-600">{errors.phoneNumber}</p>
              )}
            </div>
          </div>

          {/* Country and Visa Type */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-2">
                Select country:
              </label>
              <select
                id="country"
                name="country"
                value={formData.country}
                onChange={handleInputChange}
                className={inputClass('country')}
              >
                <option value="">Select</option>
                <option value="usa">United States</option>
                <option value="uk">United Kingdom</option>
                <option value="canada">Canada</option>
                <option value="australia">Australia</option>
                <option value="germany">Germany</option>
                <option value="france">France</option>
                <option value="japan">Japan</option>
              </select>
              {errors.country && (
                <p className="mt-1 text-sm text-red-600">{errors.country}</p>
              )}
            </div>
            <div>
              <label htmlFor="visaType" className="block text-sm font-medium text-gray-700 mb-2">
                Visa type:
              </label>
              <select
                id="visaType"
                name="visaType"
                value={formData.visaType}
                onChange={handleInputChange}
                className={inputClass('visaType')}
              >
                <option value="">Select</option>
                <option value="tourist">Tourist</option>
                <option value="business">Business</option>
                <option value="work">Work</option>
                <option value="student">Student</option>
                <option value="residence">Residence</option>
              </select>
              {errors.visaType && (
                <p className="mt-1 text-sm text-red-600">{errors.visaType}</p>
              )}
            </div>
          </div>

          {/* Appointment Day and Parts of Day */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="appointmentDay" className="block text-sm font-medium text-gray-700 mb-2">
                Appointment day:
              </label>
              <select
                id="appointmentDay"
                name="appointmentDay"
                value={formData.appointmentDay}
                onChange={handleInputChange}
                className={inputClass('appointmentDay')}
              >
                <option value="">Select</option>
                <option value="monday">Monday</option>
                <option value="tuesday">Tuesday</option>
                <option value="wednesday">Wednesday</option>
                <option value="thursday">Thursday</option>
                <option value="friday">Friday</option>
              </select>
              {errors.appointmentDay && (
                <p className="mt-1 text-sm text-red-600">{errors.appointmentDay}</p>
              )}
            </div>
            <div>
              <label htmlFor="partsOfDay" className="block text-sm font-medium text-gray-700 mb-2">
                Parts of the day:
              </label>
              <select
                id="partsOfDay"
                name="partsOfDay"
                value={formData.partsOfDay}
                onChange={handleInputChange}
                className={inputClass('partsOfDay')}
              >
                <option value="">Select</option>
                <option value="morning">Morning</option>
                <option value="afternoon">Afternoon</option>
                <option value="evening">Evening</option>
              </select>
              {errors.partsOfDay && (
                <p className="mt-1 text-sm text-red-600">{errors.partsOfDay}</p>
              )}
            </div>
          </div>

          {/* Appointment Date and Time */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="appointmentDate" className="block text-sm font-medium text-gray-700 mb-2">
                Appointment date:
              </label>
              <input
                type="date"
                id="appointmentDate"
                name="appointmentDate"
                value={formData.appointmentDate}
                onChange={handleInputChange}
                className={inputClass('appointmentDate')}
              />
              {errors.appointmentDate && (
                <p className="mt-1 text-sm text-red-600">{errors.appointmentDate}</p>
              )}
            </div>
            <div>
              <label htmlFor="appointmentTime" className="block text-sm font-medium text-gray-700 mb-2">
                Appointment time:
              </label>
              <input
                type="time"
                id="appointmentTime"
                name="appointmentTime"
                value={formData.appointmentTime}
                onChange={handleInputChange}
                className={inputClass('appointmentTime')}
              />
              {errors.appointmentTime && (
                <p className="mt-1 text-sm text-red-600">{errors.appointmentTime}</p>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-md transition duration-200"
          >
            {loading ? 'Submitting...' : 'Submit Appointment'}
          </button>
        </form>
      </div>
    </div>
  );
}
