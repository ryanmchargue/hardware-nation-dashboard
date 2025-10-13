# Airtable Integration Setup Guide

Connect your Hardware Nation dashboard to Airtable for powerful data management and collaboration.

## 🚀 Quick Setup

### Step 1: Get Your Airtable API Key

1. Go to [Airtable Account Settings](https://airtable.com/account)
2. Scroll down to "API" section
3. Click "Generate API key"
4. Copy your API key (starts with `key`)

### Step 2: Find Your Base ID

1. Open your Airtable base
2. Look at the URL: `airtable.com/app[BaseID]/...`
3. Copy the Base ID (starts with `app`)

### Step 3: Configure in Dashboard

1. Go to your Hardware Nation dashboard
2. Navigate to "Data Integration" section
3. Click "Setup" on the Airtable Integration card
4. Enter your API Key and Base ID
5. Test the connection
6. Save configuration

## 📊 Recommended Airtable Base Structure

### Content Scripts Table
Create a table called "Content Scripts" with these fields:
- **ID** (Single line text)
- **Title** (Single line text)
- **Type** (Single select: short-form, long-form, review, tutorial, unboxing)
- **Platform** (Single select: YouTube, TikTok, Instagram)
- **Status** (Single select: draft, review, approved, filming, published)
- **Script Content** (Long text)
- **Duration (seconds)** (Number)
- **Keywords** (Single line text - comma-separated)
- **Notes** (Long text)
- **Assigned To** (Single line text)
- **Created At** (Date)
- **Updated At** (Date)

### Content Pipeline Table
Create a table called "Content Pipeline" with these fields:
- **ID** (Single line text)
- **Product Name** (Single line text)
- **Platform** (Single select: YouTube, TikTok, Instagram, X)
- **Status** (Single select: planning, editing, review, ready-to-post, posted)
- **Progress Note** (Long text)
- **Created At** (Date)
- **Updated At** (Date)

### Daily Journal Table
Create a table called "Daily Journal" with these fields:
- **ID** (Single line text)
- **Date** (Date)
- **Creative Output** (Long text)
- **Team Thoughts** (Long text)
- **Created At** (Date)

### Equipment Requests Table
Create a table called "Equipment Requests" with these fields:
- **ID** (Single line text)
- **Item** (Single line text)
- **Purpose** (Long text)
- **Cost** (Currency)
- **Priority** (Single select: High, Medium, Low)
- **Status** (Single select: Pending, Approved, Purchased, Delivered)
- **Notes** (Long text)
- **Created At** (Date)

### Ideation Board Table
Create a table called "Ideation Board" with these fields:
- **ID** (Single line text)
- **Title** (Single line text)
- **Type** (Single select: short-form, long-form, collab)
- **Quick Hook** (Long text)
- **Tags** (Single line text - comma-separated)
- **Created At** (Date)

### Space Planning Table
Create a table called "Space Planning" with these fields:
- **ID** (Single line text)
- **Zone** (Single line text)
- **Description** (Long text)
- **Status** (Single select: Planned, In Progress, Complete)
- **Photo URL** (URL)
- **Created At** (Date)

## 🔄 Sync Options

### Export to Airtable
- Sends all dashboard data to your Airtable base
- Creates new records for new items
- Perfect for backup and collaboration

### Import from Airtable
- Pulls data from Airtable into your dashboard
- Overwrites local data
- Great for restoring from backup

### Bidirectional Sync
- Keeps both systems in sync
- Automatically handles conflicts
- Ideal for team collaboration

## 🛡️ Security Best Practices

1. **Never share your API key** publicly
2. **Use environment variables** in production
3. **Regularly rotate** your API keys
4. **Limit base permissions** to team members only
5. **Monitor sync logs** for unusual activity

## 🔧 Troubleshooting

### Connection Issues
- Verify your API key is correct
- Check that your Base ID is accurate
- Ensure your Airtable base is accessible

### Sync Errors
- Check table names match exactly
- Verify field names and types
- Review Airtable API limits (5 requests/second)

### Data Mismatches
- Compare field mappings in configuration
- Check data types match between systems
- Verify required fields are populated

## 📈 Advanced Features

### Custom Field Mappings
You can customize how dashboard fields map to Airtable fields by editing the configuration.

### Scheduled Syncs
Set up automated syncs using external tools like Zapier or Make.com.

### Team Collaboration
Share your Airtable base with team members for collaborative editing.

## 🆘 Support

If you encounter issues:
1. Check the browser console for error messages
2. Verify your Airtable base structure matches recommendations
3. Test connection with minimal data first
4. Contact support with specific error messages

## 🔗 Useful Links

- [Airtable API Documentation](https://airtable.com/developers/web/api/introduction)
- [Airtable Field Types](https://airtable.com/developers/web/api/field-model)
- [Rate Limits](https://airtable.com/developers/web/api/rate-limits)
- [Airtable Community](https://community.airtable.com/)

---

**Ready to sync?** Configure your connection in the dashboard and start managing your content workflow with Airtable! 🎯
