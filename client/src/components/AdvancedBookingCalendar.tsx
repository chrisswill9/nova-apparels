import { useState } from 'react';
import { ChevronLeft, ChevronRight, Clock, Check, Users, MapPin, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { sendBookingConfirmationEmail } from '@/lib/emailService';

interface TimeSlot {
  time: string;
  available: boolean;
}

interface BookingCalendarProps {
  onBookingComplete?: (booking: BookingDetails) => void;
}

interface BookingDetails {
  date: Date;
  time: string;
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  duration: string;
  location: string;
  notes: string;
  preferences: string[];
}

const SERVICE_TYPES = [
  {
    id: 'styling',
    label: 'Personal Styling',
    desc: 'Expert wardrobe guidance',
    icon: '👔',
    durations: ['30 min', '60 min', '90 min'],
    price: '$150-$300',
  },
  {
    id: 'fitting',
    label: 'Private Fitting',
    desc: 'Exclusive fitting session',
    icon: '📏',
    durations: ['45 min', '60 min', '90 min'],
    price: '$200-$400',
  },
  {
    id: 'consultation',
    label: 'Fashion Consultation',
    desc: 'Trend analysis & tips',
    icon: '✨',
    durations: ['30 min', '60 min'],
    price: '$100-$200',
  },
  {
    id: 'tailoring',
    label: 'Custom Tailoring',
    desc: 'Bespoke garment creation',
    icon: '✂️',
    durations: ['60 min', '90 min', '120 min'],
    price: '$300-$600',
  },
];

const PREFERENCES = [
  'Virtual consultation available',
  'In-store appointment',
  'Home visit',
  'Weekend availability',
  'Early morning (before 10am)',
  'Evening (after 5pm)',
];

export function AdvancedBookingCalendar({ onBookingComplete }: BookingCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 2, 8));
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [bookingType, setBookingType] = useState('styling');
  const [duration, setDuration] = useState('60 min');
  const [location, setLocation] = useState('in-store');
  const [notes, setNotes] = useState('');
  const [preferences, setPreferences] = useState<string[]>([]);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const timeSlots: TimeSlot[] = [
    { time: '10:00 AM', available: true },
    { time: '11:00 AM', available: true },
    { time: '12:00 PM', available: false },
    { time: '2:00 PM', available: true },
    { time: '3:00 PM', available: true },
    { time: '4:00 PM', available: true },
    { time: '5:00 PM', available: false },
  ];

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
    setSelectedDate(null);
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
    setSelectedDate(null);
  };

  const handleDateSelect = (day: number) => {
    const selected = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    setSelectedDate(selected);
    setSelectedTime(null);
  };

  const handlePreferenceToggle = (pref: string) => {
    setPreferences((prev) =>
      prev.includes(pref) ? prev.filter((p) => p !== pref) : [...prev, pref]
    );
  };

  const handleConfirmBooking = async () => {
    if (selectedDate && selectedTime && customerName && customerEmail && customerPhone) {
      setIsSubmitting(true);
      
      const booking: BookingDetails = {
        date: selectedDate,
        time: selectedTime,
        name: customerName,
        email: customerEmail,
        phone: customerPhone,
        serviceType: bookingType,
        duration,
        location,
        notes,
        preferences,
      };
      
      // Send confirmation email
      const emailData = {
        name: customerName,
        email: customerEmail,
        phone: customerPhone,
        serviceType: bookingType,
        date: selectedDate.toLocaleDateString(),
        time: selectedTime,
        duration,
        location,
        notes,
        preferences,
      };
      
      await sendBookingConfirmationEmail(emailData);
      
      setBookingConfirmed(true);
      setIsSubmitting(false);
      
      if (onBookingComplete) {
        onBookingComplete(booking);
      }
      
      setTimeout(() => {
        setBookingConfirmed(false);
        resetForm();
      }, 4000);
    }
  };

  const resetForm = () => {
    setSelectedDate(null);
    setSelectedTime(null);
    setCustomerName('');
    setCustomerEmail('');
    setCustomerPhone('');
    setBookingType('styling');
    setDuration('60 min');
    setLocation('in-store');
    setNotes('');
    setPreferences([]);
    setStep(1);
  };

  const monthName = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });
  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);

  const calendarDays = [];
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(i);
  }

  const currentService = SERVICE_TYPES.find((s) => s.id === bookingType);
  const availableDurations = currentService?.durations || [];

  if (bookingConfirmed) {
    return (
      <Card className="p-8 bg-primary/5 border-primary text-center">
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
            <Check className="w-8 h-8 text-primary" />
          </div>
        </div>
        <h3 className="text-2xl font-bold mb-2">Booking Confirmed!</h3>
        <p className="text-muted-foreground mb-4">
          Confirmation email sent to <span className="font-semibold">{customerEmail}</span>
        </p>
        <div className="bg-background rounded-lg p-4 text-left space-y-2 text-sm mb-6">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Service:</span>
            <span className="font-medium">{currentService?.label}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Date & Time:</span>
            <span className="font-medium">
              {selectedDate?.toLocaleDateString()} at {selectedTime}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Duration:</span>
            <span className="font-medium">{duration}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Location:</span>
            <span className="font-medium capitalize">{location}</span>
          </div>
        </div>
        
        <div className="bg-accent/10 border border-accent rounded-lg p-4 mb-6 text-sm">
          <p className="text-muted-foreground">
            <strong>With 15 years of experience</strong> in luxury menswear, our team is committed to delivering exceptional service tailored to your unique style and preferences.
          </p>
        </div>
        
        <p className="text-xs text-muted-foreground">
          Our team will contact you shortly to confirm details and answer any questions.
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-8">
      {/* Progress Indicator */}
      <div className="flex items-center justify-between mb-8">
        {[1, 2, 3, 4].map((s) => (
          <div key={s} className="flex items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                s <= step
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground'
              }`}
            >
              {s}
            </div>
            {s < 4 && (
              <div
                className={`w-12 h-1 mx-2 transition-all ${
                  s < step ? 'bg-primary' : 'bg-muted'
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Service Selection */}
      {step === 1 && (
        <div>
          <h3 className="text-lg font-semibold mb-4">Select Your Service</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SERVICE_TYPES.map((type) => (
              <button
                key={type.id}
                onClick={() => {
                  setBookingType(type.id);
                  setDuration(type.durations[1] || type.durations[0]);
                }}
                className={`p-5 rounded-lg border-2 transition-all text-left ${
                  bookingType === type.id
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-semibold text-lg">{type.label}</p>
                    <p className="text-sm text-muted-foreground">{type.desc}</p>
                  </div>
                  <span className="text-2xl">{type.icon}</span>
                </div>
                <p className="text-sm font-medium text-primary">{type.price}</p>
              </button>
            ))}
          </div>
          <Button
            onClick={() => setStep(2)}
            className="w-full mt-6"
            size="lg"
          >
            Continue to Date & Time
          </Button>
        </div>
      )}

      {/* Step 2: Date & Time Selection */}
      {step === 2 && (
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-4">Select Date & Time</h3>
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h4 className="text-lg font-semibold">{monthName}</h4>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={handlePrevMonth}>
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleNextMonth}>
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-2 mb-4">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                  <div key={day} className="text-center text-sm font-semibold text-muted-foreground">
                    {day}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-2 mb-6">
                {calendarDays.map((day, index) => (
                  <button
                    key={index}
                    onClick={() => day && handleDateSelect(day)}
                    disabled={!day}
                    className={`aspect-square rounded-lg border transition-all text-sm font-medium ${
                      !day
                        ? 'invisible'
                        : selectedDate?.getDate() === day &&
                          selectedDate?.getMonth() === currentDate.getMonth()
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'border-border hover:border-primary hover:bg-primary/5'
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>

              {selectedDate && (
                <div>
                  <p className="text-sm font-semibold mb-4">
                    Available times for {selectedDate.toLocaleDateString()}
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot.time}
                        onClick={() => slot.available && setSelectedTime(slot.time)}
                        disabled={!slot.available}
                        className={`p-3 rounded-lg border-2 transition-all flex items-center justify-center gap-2 ${
                          !slot.available
                            ? 'opacity-50 cursor-not-allowed border-border'
                            : selectedTime === slot.time
                            ? 'border-primary bg-primary/5'
                            : 'border-border hover:border-primary'
                        }`}
                      >
                        <Clock className="w-4 h-4" />
                        <span className="text-sm font-medium">{slot.time}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          </div>

          {selectedDate && selectedTime && (
            <div className="flex gap-3">
              <Button
                onClick={() => setStep(1)}
                variant="outline"
                className="flex-1"
                size="lg"
              >
                Back
              </Button>
              <Button
                onClick={() => setStep(3)}
                className="flex-1"
                size="lg"
              >
                Continue to Details
              </Button>
            </div>
          )}
        </div>
      )}

      {/* Step 3: Duration & Location */}
      {step === 3 && (
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-4">Session Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-3">Duration</label>
                <div className="space-y-2">
                  {availableDurations.map((dur) => (
                    <button
                      key={dur}
                      onClick={() => setDuration(dur)}
                      className={`w-full p-3 rounded-lg border-2 transition-all text-left ${
                        duration === dur
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <p className="font-medium">{dur}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-3">Location Type</label>
                <div className="space-y-2">
                  {[
                    { id: 'in-store', label: 'In-Store', icon: '🏪' },
                    { id: 'virtual', label: 'Virtual', icon: '💻' },
                    { id: 'home', label: 'Home Visit', icon: '🏠' },
                  ].map((loc) => (
                    <button
                      key={loc.id}
                      onClick={() => setLocation(loc.id)}
                      className={`w-full p-3 rounded-lg border-2 transition-all text-left flex items-center gap-3 ${
                        location === loc.id
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <span className="text-xl">{loc.icon}</span>
                      <p className="font-medium">{loc.label}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-3">Preferences</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {PREFERENCES.map((pref) => (
                <button
                  key={pref}
                  onClick={() => handlePreferenceToggle(pref)}
                  className={`p-3 rounded-lg border-2 transition-all text-left text-sm ${
                    preferences.includes(pref)
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-4 h-4 rounded border-2 flex items-center justify-center ${
                        preferences.includes(pref)
                          ? 'bg-primary border-primary'
                          : 'border-border'
                      }`}
                    >
                      {preferences.includes(pref) && (
                        <Check className="w-3 h-3 text-primary-foreground" />
                      )}
                    </div>
                    {pref}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              onClick={() => setStep(2)}
              variant="outline"
              className="flex-1"
              size="lg"
            >
              Back
            </Button>
            <Button
              onClick={() => setStep(4)}
              className="flex-1"
              size="lg"
            >
              Continue to Contact Info
            </Button>
          </div>
        </div>
      )}

      {/* Step 4: Contact Information */}
      {step === 4 && (
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-4">Your Information</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Full Name *</label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email Address *</label>
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Phone Number *</label>
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="Enter your phone number"
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Additional Notes</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell us about your specific needs or preferences..."
                  rows={4}
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
              </div>
            </div>
          </div>

          {/* Booking Summary */}
          <Card className="p-6 bg-card border-2 border-primary/20">
            <h4 className="font-semibold mb-4 flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Booking Summary
            </h4>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Service:</span>
                <span className="font-medium">{currentService?.label}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Date & Time:</span>
                <span className="font-medium">
                  {selectedDate?.toLocaleDateString()} at {selectedTime}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Duration:</span>
                <span className="font-medium">{duration}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Location:</span>
                <span className="font-medium capitalize">{location}</span>
              </div>
              {preferences.length > 0 && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Preferences:</span>
                  <span className="font-medium">{preferences.length} selected</span>
                </div>
              )}
            </div>
          </Card>

          <div className="flex gap-3">
            <Button
              onClick={() => setStep(3)}
              variant="outline"
              className="flex-1"
              size="lg"
            >
              Back
            </Button>
            <Button
              onClick={handleConfirmBooking}
              disabled={!customerName || !customerEmail || !customerPhone || isSubmitting}
              className="flex-1"
              size="lg"
            >
              {isSubmitting ? 'Sending...' : 'Confirm Booking'}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
