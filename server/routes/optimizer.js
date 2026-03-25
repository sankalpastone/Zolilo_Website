const express = require('express');
const { protect } = require('../middleware/auth');
const router  = express.Router();

// POST /api/optimizer
router.post('/', protect, async (req, res) => {
  try {
    const { businessName, category, keywords, location } = req.body;
    if (!businessName || !keywords)
      return res.status(400).json({ error: 'businessName and keywords required' });

    const cats = { guest_house: 'guest house / hotel', salon: 'salon / beauty parlour' };
    const catLabel = cats[category] || category || 'business';
    const kws  = keywords.split(',').map(k => k.trim()).filter(Boolean);

    const description = `Welcome to ${businessName}! We are a premier ${catLabel}${location ? ` located in ${location}` : ''}, offering exceptional services tailored to your needs. Our expertise includes ${kws.slice(0, 3).join(', ')}${kws.length > 3 ? ` and more` : ''}. ${businessName} is committed to delivering a memorable experience with a focus on quality, comfort, and customer satisfaction. ${kws.includes('affordable') || kws.includes('budget') ? 'We offer competitive pricing without compromising on quality. ' : ''}Visit us today and discover why we are the preferred choice for discerning customers${location ? ` in ${location}` : ''}.`;

    const tags = kws.concat([businessName.toLowerCase(), catLabel.split('/')[0].trim()]).slice(0, 10);

    const title = `${businessName} — ${kws[0] ? kws[0].charAt(0).toUpperCase() + kws[0].slice(1) : 'Best'} ${catLabel}${location ? ` in ${location}` : ''}`;

    res.json({
      success: true,
      data: { title, description, tags, charCount: description.length },
    });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

module.exports = router;
