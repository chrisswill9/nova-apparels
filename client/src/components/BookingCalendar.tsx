import { useState } from 'react';
import { ChevronLeft, ChevronRight, Clock, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface TimeSlot {
  time: string;
  available: boolean;
}

interface BookingCalendarProps {
  onBookingComplete?: (date: Date, time: string, name: string, email: string) => void;
}

export function BookingCalendar({ onBookingComplete }: BookingCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 2, 8)); // March 8, 2026
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [bookingType, setBookingType] = useState('styling');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  // Time slots for the day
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
    setSelectedTime(null);
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
    setSelectedDate(null);
    setSelectedTime(null);
  };

  const handleDateSelect = (day: number) => {
    const selected = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    setSelectedDate(selected);
    setSelectedTime(null);
  };

  const handleConfirmBooking = () => {
    if (selectedDate && selectedTime && customerName && customerEmail) {
      setBookingConfirmed(true);
      if (onBookingComplete) {
        onBookingComplete(selectedDate, selectedTime, customerName, customerEmail);
      }
      // Reset after 3 seconds
      setTimeout(() => {
        setBookingConfirmed(false);
        setSelectedDate(null);
        setSelectedTime(null);
        setCustomerName('');
        setCustomerEmail('');
      }, 3000);
    }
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

  const isDateSelected = selectedDate && 
    selectedDate.getDate() === new Date().getDate() ||
    (selectedDate && selectedDate.getMonth() === currentDate.getMonth() && 
     selectedDate.getFullYear() === currentDate.getFullYear());

  return (
    <div className="space-y-8">
      {bookingConfirmed ? (
        <Card className="p-8 bg-primary/5 border-primary text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <Check className="w-8 h-8 text-primary" />
            </div>
          </div>
          <h3 className="text-2xl font-bold mb-2">Booking Confirmed!</h3>
          <p className="text-muted-foreground mb-4">
            We've sent a confirmation email to <span className="font-semibold">{customerEmail}</span>
          </p>
          <p className="text-sm text-muted-foreground">
            {selectedDate?.toLocaleDateString()} at {selectedTime}
          </p>
        </Card>
      ) : (
        <>
          {/* Booking Type Selection */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Select Service Type</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { id: 'styling', label: 'Personal Styling', desc: 'Expert wardrobe guidance' },
                { id: 'fitting', label: 'Private Fitting', desc: 'Exclusive fitting session' },
                { id: 'consultation', label: 'Fashion Consultation', desc: 'Trend analysis & tips' },
                { id: 'tailoring', label: 'Custom Tailoring', desc: 'Bespoke garment creation' },
              ].map((type) => (
                <button
                  key={type.id}
                  onClick={() => setBookingType(type.id)}
                  className={`p-4 rounded-lg border-2 transition-all text-left ${
                    bookingType === type.id
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <p className="font-semibold text-sm">{type.label}</p>
                  <p className="text-xs text-muted-foreground">{type.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Calendar */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Select Date</h3>
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h4 className="text-lg font-semibold">{monthName}</h4>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handlePrevMonth}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleNextMonth}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Weekday headers */}
              <div className="grid grid-cols-7 gap-2 mb-4">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                  <div key={day} className="text-center text-sm font-semibold text-muted-foreground">
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar days */}
              <div className="grid grid-cols-7 gap-2">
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
            </Card>
          </div>

          {/* Time Slots */}
          {selectedDate && (
            <div>
              <h3 className="text-lg font-semibold mb-4">Select Time</h3>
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

          {/* Customer Information */}
          {selectedDate && selectedTime && (
            <div>
              <h3 className="text-lg font-semibold mb-4">Your Information</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name</label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email Address</label>
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Booking Summary */}
          {selectedDate && selectedTime && customerName && customerEmail && (
            <Card className="p-6 bg-card border-2 border-primary/20">
              <h4 className="font-semibold mb-4">Booking Summary</h4>
              <div className="space-y-3 text-sm mb-6">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Service Type:</span>
                  <span className="font-medium capitalize">{bookingType.replace('-', ' ')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Date:</span>
                  <span className="font-medium">{selectedDate.toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Time:</span>
                  <span className="font-medium">{selectedTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Name:</span>
                  <span className="font-medium">{customerName}</span>
                </div>
              </div>
              <Button
                onClick={handleConfirmBooking}
                className="w-full"
                size="lg"
              >
                Confirm Booking
              </Button>
            </Card>
          )}
        </>
      )}
    </div>
  );
}
