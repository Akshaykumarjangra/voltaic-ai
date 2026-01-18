# Security Policy

## Supported Versions

Currently supported versions of Voltaic-AI:

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |
| < 1.0   | :x:                |

## Reporting a Vulnerability

We take security seriously. If you discover a security vulnerability in Voltaic-AI, please report it responsibly.

### How to Report

**DO NOT** create a public GitHub issue for security vulnerabilities.

Instead, please email: **security@voltaic-ai.com**

Include in your report:
- Description of the vulnerability
- Steps to reproduce
- Potential impact
- Suggested fix (if any)

### What to Expect

- **Acknowledgment**: Within 48 hours
- **Initial Assessment**: Within 5 business days
- **Status Updates**: Every 7 days
- **Fix Timeline**: Depends on severity
  - Critical: 1-7 days
  - High: 7-14 days
  - Medium: 14-30 days
  - Low: 30-90 days

### Disclosure Policy

- We will coordinate disclosure timing with you
- We will credit you in release notes (unless you prefer anonymity)
- We will not pursue legal action against good-faith security researchers

## Security Best Practices

If you're deploying Voltaic-AI:

### Environment Variables
- Never commit `.env.local` or `.env`
- Use strong, unique passwords
- Rotate API keys regularly
- Use environment-specific keys (test vs production)

### Database
- Use Row Level Security (RLS) policies
- Limit database access
- Enable automatic backups
- Monitor for suspicious queries

### Authentication
- Enable email confirmation
- Use strong password requirements
- Implement rate limiting on auth endpoints
- Monitor failed login attempts

### API Security
- Validate all inputs
- Sanitize user data
- Implement CORS properly
- Use HTTPS only

### Admin Access
- Use separate admin emails
- Monitor admin actions
- Implement 2FA for admin accounts (future)
- Limit admin user count

## Known Security Considerations

### Current Implementation

1. **Admin Identification**: Currently by email in SQL schema
   - **Recommendation**: Move to environment variable
   - **Future**: Separate admin_users table

2. **Payment Verification**: Manual admin verification required
   - **Status**: Working as intended
   - **Future**: Automatic webhook verification

3. **RLS Policies**: Implemented for profiles table
   - **Status**: ✅ Secure
   - **Coverage**: All user data protected

4. **Rate Limiting**: Not yet implemented
   - **Status**: ⚠️ Recommended for production
   - **Priority**: Medium

## Security Updates

We will announce security updates via:
- GitHub Security Advisories
- Email to registered users
- Release notes in CHANGELOG.md

## Third-Party Dependencies

We regularly audit dependencies for vulnerabilities:
- Automated Dependabot alerts enabled
- Manual review of critical dependencies
- Update policy: Security patches within 7 days

## Compliance

- **GDPR**: User data deletion on request
- **CCPA**: User data export available
- **SOC 2**: Supabase is SOC 2 compliant
- **PCI DSS**: Payment processing via Razorpay (PCI compliant)

## Questions?

For non-security questions, please:
- Open a GitHub issue
- Email support@voltaic-ai.com

**Thank you for helping keep Voltaic-AI secure!** 🔒
