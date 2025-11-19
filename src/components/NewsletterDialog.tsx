import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

interface NewsletterDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const NewsletterDialog = ({ open, onOpenChange }: NewsletterDialogProps) => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    companyName: '',
    position: '',
    email: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Prepare the form data for submission
      const payload = {
        access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY,
        subject: 'New Newsletter Subscription - Blank Canvas Agency',
        from_name: `${formData.firstName} ${formData.lastName}`,
        to_email: 'sales@blankcanvasagency.co.za',
        firstName: formData.firstName,
        lastName: formData.lastName,
        companyName: formData.companyName,
        position: formData.position,
        email: formData.email,
      };

      // Try Web3Forms first
      if (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY) {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });

        const result = await response.json();

        if (result.success) {
          toast({
            title: 'Thank you for subscribing!',
            description: 'We will notify you when we launch.',
          });

          // Reset form and close dialog
          setFormData({
            firstName: '',
            lastName: '',
            companyName: '',
            position: '',
            email: '',
          });
          onOpenChange(false);
        } else {
          throw new Error('Submission failed');
        }
      } else {
        // Fallback to mailto if no API key is configured
        const emailBody = `
New Newsletter Subscription

First Name: ${formData.firstName}
Last Name: ${formData.lastName}
Company Name: ${formData.companyName}
Position: ${formData.position}
Email: ${formData.email}
        `.trim();

        const mailtoLink = `mailto:sales@blankcanvasagency.co.za?subject=New Newsletter Subscription&body=${encodeURIComponent(emailBody)}`;
        window.location.href = mailtoLink;

        toast({
          title: 'Thank you for subscribing!',
          description: 'We will notify you when we launch.',
        });

        // Reset form and close dialog
        setFormData({
          firstName: '',
          lastName: '',
          companyName: '',
          position: '',
          email: '',
        });
        onOpenChange(false);
      }
    } catch (error) {
      console.error('Form submission error:', error);
      toast({
        title: 'Error',
        description: 'Something went wrong. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] font-bodoni">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bodoni">Stay Updated</DialogTitle>
          <DialogDescription className="font-bodoni">
            Be the first to know when we launch. Enter your details below.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName" className="font-bodoni">
                First Name *
              </Label>
              <Input
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
                className="font-bodoni"
                placeholder="John"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName" className="font-bodoni">
                Last Name *
              </Label>
              <Input
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
                className="font-bodoni"
                placeholder="Doe"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="companyName" className="font-bodoni">
              Company Name *
            </Label>
            <Input
              id="companyName"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              required
              className="font-bodoni"
              placeholder="Your Company"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="position" className="font-bodoni">
              Position *
            </Label>
            <Input
              id="position"
              name="position"
              value={formData.position}
              onChange={handleChange}
              required
              className="font-bodoni"
              placeholder="Your Role"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="font-bodoni">
              Email Address *
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="font-bodoni"
              placeholder="you@example.com"
            />
          </div>

          <Button
            type="submit"
            className="w-full font-bodoni text-lg"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Notify Me'}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default NewsletterDialog;
