# MediRemind

## Current State
A medicine reminder app with:
- Login page
- Dashboard with today's medications and adherence stats
- Medications management page
- Dose history page
- Profile page
- Backend: user profiles, medications, dose logs, adherence stats

## Requested Changes (Diff)

### Add
- **Emergency Numbers**: Page to store and manage emergency contacts (name, number, relationship). Quick-dial UI.
- **Heartbeat Monitor**: Page with animated heart rate visualization. Simulated BPM display with start/stop monitor, pulse animation, BPM history graph.
- **AI Doctor**: Chat-based page where user can describe symptoms. Rule-based AI provides disease risk assessment, advice, and recommendations to consult a doctor.
- **Health Reports**: Page to submit a health report (symptoms checklist, vitals like BP, weight, glucose). After submission, AI analyzes the data and shows which diseases the user may be at risk of (e.g., diabetes, hypertension, anemia) with risk levels.
- Backend: Emergency contacts CRUD, Health reports storage, report analysis results storage.

### Modify
- Navigation (AppHeader/AppFooter) to include links to new pages.
- Dashboard to show quick-access buttons to emergency page and AI doctor.

### Remove
- Nothing removed.

## Implementation Plan
1. Add EmergencyContact, HealthReport types to backend.
2. Add CRUD functions for emergency contacts.
3. Add saveHealthReport and getHealthReports functions.
4. Update routeTree with 4 new routes: /emergency, /heartbeat, /ai-doctor, /reports.
5. Create EmergencyPage: list/add/delete emergency contacts, quick-call links.
6. Create HeartbeatPage: animated BPM monitor with simulated pulse, chart with recharts.
7. Create AIDoctorPage: chat interface with rule-based symptom analysis.
8. Create ReportsPage: form to log vitals/symptoms, submit saves to backend, analysis panel shows disease risks.
9. Update AppHeader navigation to include all new pages.
10. Update Dashboard with quick-access cards.
