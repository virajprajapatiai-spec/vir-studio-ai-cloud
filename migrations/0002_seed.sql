INSERT OR IGNORE INTO projects (id, name, description, status, default_language)
VALUES ('vir-studio-main', 'VIR STUDIO AI CLOUD', 'Standalone AI content creation workspace. Approval required before publishing.', 'active', 'Gujarati + Hinglish');

INSERT OR IGNORE INTO agents (id, project_id, name, role, description, status) VALUES
('agent-research','vir-studio-main','Research Agent','research','Topics, trends and references શોધે છે.','ready'),
('agent-script','vir-studio-main','Script Agent','script','Hooks, scripts and captions બનાવે છે.','ready'),
('agent-voice','vir-studio-main','Voice Agent','voice','Voiceover generation માટે તૈયારી કરે છે.','planned'),
('agent-visual','vir-studio-main','Visual Agent','visual','AI image and video scene ideas બનાવે છે.','planned'),
('agent-editing','vir-studio-main','Editing Agent','editing','Shot list, transitions and editing plan બનાવે છે.','planned'),
('agent-publishing','vir-studio-main','Publishing Agent','publishing','Approved content માટે publishing jobs તૈયાર કરે છે; approval વિના publish નહીં કરે.','planned');

INSERT OR IGNORE INTO content_items (id, project_id, title, topic, language, content_type, status, script, caption, hashtags_json, editing_plan)
VALUES ('sample-reel-001','vir-studio-main','Welcome to VIR STUDIO','VIR STUDIO AI CLOUD introduction','Gujarati + Hinglish','reel','draft',
'Welcome to VIR STUDIO AI CLOUD — tamaru AI-powered content creation workspace.',
'તમારા ideas ને creative content માં ફેરવો. Approval પહેલાં કોઈ પોસ્ટ publish નહીં થાય.',
'["VIRStudio","AICreator","GujaratiCreator"]',
'Opening title; introduce the workspace; show the approval-first workflow; closing brand card.');

INSERT OR IGNORE INTO settings (key, value_json, is_secret) VALUES
('publishing_enabled','false',0),
('approval_required','true',0),
('default_language','"Gujarati + Hinglish"',0);

INSERT OR IGNORE INTO activity_log (id, project_id, actor, action, entity_type, entity_id, details_json)
VALUES ('activity-initialized','vir-studio-main','system','database_seeded','project','vir-studio-main','{"message":"Initial VIR STUDIO AI CLOUD workspace seeded. Publishing remains disabled."}');
