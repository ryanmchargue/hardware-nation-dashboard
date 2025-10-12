# 🛡️ API COMPLIANCE & PLATFORM RULES - CRITICAL DOCUMENTATION

## ⚠️ **MANDATORY READING FOR ALL DEVELOPERS**

**THIS IS NOT OPTIONAL - ALL DEVELOPERS MUST READ AND FOLLOW THESE RULES**

---

## 🚨 **CRITICAL COMPLIANCE REQUIREMENTS**

### **1. NEVER VIOLATE PLATFORM TERMS OF SERVICE**
- **YouTube**: Must use official YouTube Data API v3 ONLY
- **Instagram**: Must use official Instagram Basic Display API ONLY  
- **TikTok**: Must use official TikTok Business API ONLY (when available)
- **NO SCRAPING**: Any form of web scraping is strictly prohibited

### **2. RATE LIMITS ARE SACRED**
- **YouTube API**: 10,000 units/day (respect quotas)
- **Instagram API**: 200 requests/hour per user
- **TikTok API**: Limited requests (varies by approval level)
- **NO BYPASSING**: Never attempt to circumvent rate limits

### **3. DATA USAGE RESTRICTIONS**
- **ONLY AGGREGATE DATA**: No individual user data collection
- **NO PERSONAL INFO**: Never store personal information
- **PUBLIC DATA ONLY**: Only access publicly available metrics
- **NO CONTENT STORAGE**: Don't store actual posts/videos

---

## 📋 **PLATFORM-SPECIFIC COMPLIANCE RULES**

### **YouTube Data API v3**
✅ **ALLOWED:**
- Channel statistics (subscriber count, view count, video count)
- Public video metadata (title, description, metrics)
- Search results for public content
- Channel information

❌ **PROHIBITED:**
- Private channel data
- Individual user comments
- User personal information
- Content that violates YouTube's terms

**Rate Limits:**
- 10,000 quota units per day
- Each API call consumes different units
- Monitor usage in Google Cloud Console

### **Instagram Basic Display API**
✅ **ALLOWED:**
- Public account metrics (follower count, media count)
- Public post metrics (likes, comments)
- Public media metadata

❌ **PROHIBITED:**
- Private account data
- User stories
- Direct messages
- Personal information

**Rate Limits:**
- 200 requests per hour per user
- Monitor in Facebook Developer Console

### **TikTok Business API**
✅ **ALLOWED (when approved):**
- Public account metrics
- Public video statistics
- Business account analytics

❌ **PROHIBITED:**
- Personal account data
- Private content
- User personal information
- Any data not explicitly approved

**Rate Limits:**
- Varies by approval level
- Strict monitoring required

---

## 🔒 **TECHNICAL SAFEGUARDS IMPLEMENTED**

### **1. API-Only Architecture**
```typescript
// ✅ CORRECT - Using official APIs
const response = await fetch(`https://www.googleapis.com/youtube/v3/channels?part=statistics&id=${channelId}&key=${apiKey}`);

// ❌ FORBIDDEN - Any scraping attempts
// const response = await fetch('https://youtube.com/channel/...'); // NEVER DO THIS
```

### **2. Rate Limit Protection**
- Built-in delays between requests
- Automatic retry with exponential backoff
- Quota monitoring and alerts
- Graceful degradation when limits reached

### **3. Data Sanitization**
- Only store aggregate metrics
- No personal identifiers
- Automatic data expiration (30 days)
- No content storage

### **4. Error Handling**
- Respect API error responses
- Never retry forbidden requests
- Log compliance violations
- Automatic fallback to mock data

---

## 📊 **MONITORING & AUDITING**

### **Required Monitoring:**
1. **API Usage Tracking**: Monitor all API calls and quotas
2. **Rate Limit Compliance**: Track requests per hour/day
3. **Error Rate Monitoring**: Watch for forbidden access attempts
4. **Data Retention**: Ensure 30-day data expiration

### **Audit Trail:**
- All API calls logged with timestamps
- Rate limit status tracked
- Error responses documented
- Compliance violations flagged

---

## 🚫 **WHAT NEVER TO DO**

### **FORBIDDEN PRACTICES:**
1. **Web Scraping**: Never scrape any social media platform
2. **Bypass Rate Limits**: Never attempt to circumvent API limits
3. **Store Personal Data**: Never store individual user information
4. **Unauthorized APIs**: Never use unofficial or reverse-engineered APIs
5. **Bulk Data Collection**: Never attempt to collect large datasets
6. **Automated Interactions**: Never automate posting or interactions

### **RED FLAG CODE PATTERNS:**
```typescript
// ❌ NEVER WRITE CODE LIKE THIS:
// - fetch('https://youtube.com/...') // Direct scraping
// - setInterval(() => makeRequest(), 100) // Bypassing rate limits
// - storing user personal information
// - using unofficial APIs
// - bulk data collection scripts
```

---

## ⚖️ **LEGAL COMPLIANCE**

### **Terms of Service Compliance:**
- **YouTube**: Must comply with YouTube Terms of Service
- **Instagram**: Must comply with Instagram Terms of Use
- **TikTok**: Must comply with TikTok Terms of Service
- **General**: Must comply with all platform developer agreements

### **Data Protection:**
- **GDPR Compliance**: No personal data collection
- **CCPA Compliance**: Respect user privacy rights
- **Platform Policies**: Follow all platform data policies

---

## 🔧 **DEVELOPMENT GUIDELINES**

### **Before Making Changes:**
1. **Read Platform Documentation**: Always check latest API docs
2. **Review Rate Limits**: Understand current quota restrictions
3. **Test in Sandbox**: Use test environments first
4. **Monitor Usage**: Track API consumption

### **Code Review Requirements:**
- All API integration code must be reviewed
- Compliance check required before merge
- Rate limit handling must be verified
- Error handling must be comprehensive

### **Testing Protocol:**
- Use official API test environments
- Verify rate limit handling
- Test error scenarios
- Validate data sanitization

---

## 📞 **ESCALATION PROCEDURES**

### **If Compliance Issues Arise:**
1. **Immediate**: Stop all API calls
2. **Document**: Record what happened
3. **Report**: Notify team lead immediately
4. **Review**: Analyze compliance violations
5. **Fix**: Implement proper safeguards
6. **Test**: Verify fixes before resuming

### **Emergency Contacts:**
- **Technical Lead**: [Contact Info]
- **Legal Team**: [Contact Info]
- **Platform Support**: Use official support channels

---

## 📚 **RESOURCES & DOCUMENTATION**

### **Official Documentation:**
- [YouTube Data API v3](https://developers.google.com/youtube/v3)
- [Instagram Basic Display API](https://developers.facebook.com/docs/instagram-basic-display-api)
- [TikTok Business API](https://developers.tiktok.com/)

### **Compliance Resources:**
- [YouTube API Terms](https://developers.google.com/youtube/terms/api-services-terms-of-service)
- [Facebook Platform Policy](https://developers.facebook.com/policy/)
- [TikTok Developer Agreement](https://developers.tiktok.com/terms)

---

## ⚠️ **FINAL WARNING**

**VIOLATING THESE RULES CAN RESULT IN:**
- Platform API access revocation
- Legal action from platforms
- Damage to Hardware Nation's reputation
- Loss of business partnerships

**ALL DEVELOPERS MUST:**
- Read this document completely
- Understand compliance requirements
- Follow all technical safeguards
- Report any potential violations immediately

---

**This document is mandatory reading for ALL developers working on this project. Ignorance of these rules is not an excuse for violations.**

**Last Updated**: [Current Date]
**Review Required**: Every 3 months
**Next Review**: [Date + 3 months]
