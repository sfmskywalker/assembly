from look import D, repos
from comments import replies
from pathlib import Path
import json
from html import escape as esc
base=Path(__file__).resolve().parents[2]
src=json.loads(Path('source-links.json').read_text())
def reply(k,i):return replies(k)[i]['url']
def page(k):return D[k]['url']
def loc(k,line):return src[k]+'#L'+str(line)
items=[
 dict(name='Find the exact child run',area='Production support',signal='2 requests',title='Which of the five runs was it?',
 why='During an incident, support teams may have to match IDs across several logs. Every company can test the same question with its own example. This is the strongest first experiment because the time and the correctness of the answer are both measurable.',
 req=[('sI121','Wants to drill down from a parent instance through its children, including multiple levels.'),('I7398','A loop dispatches the same workflow five times. The user needs to identify the instance created by iteration three.')],
 who='The operations lead at a company running order, claims or document processing in Elsa.',
 offer='Open a parent run, pick a dispatch and jump to the exact child run. Show its status and a way back. If the records cannot establish a unique link, say so. No guessing from a shared correlation ID, automatic retries or changes to the workflow.',
 test='Reconstruct five dispatches from a redacted incident. Ask a second operator to find the third child with today’s tools and with a hand-prepared list. Measure time, wrong matches and whether a developer was needed.',
 risk='Stop if their current viewer already answers it, or if their stored evidence cannot distinguish the launches. Extra recording for future runs would change the scope.',
 now='Elsa records parent information on dispatch, and React Studio has a link back to the parent. The useful addition is navigation in the other direction with evidence for a specific dispatch. A parent ID alone cannot distinguish five iterations.',
 refs=[('Dispatch implementation',loc('disp',144)),('Parent link in React Studio',loc('reactRun',63)),('Instance list filters',loc('queryInst',8))],
 foot='The earlier “Why is this workflow still waiting?” concept is broader. This is the part with direct requests. The two authors did not request an automatic diagnosis.'),
 dict(name='Show which workflows a change affects',area='Release management',signal='2 requests',title='Can we change the shared approval workflow?',
 why='Teams that reuse workflow definitions face the same release risk. One requester described keeping a dependency list by hand. That makes the value of replacing it straightforward to test.',
 req=[('I4240','Wants a list of workflows consuming a sub-workflow, including the versions used.'),('I9284','Maintains a manual list in the workflow description and asks for current, clickable references before editing or deleting a workflow.')],
 who='An engineering lead responsible for releasing shared workflows used by several product teams.',
 offer='In Elsa 3 Blazor Studio, show the direct consumers of one reusable workflow, link to each caller and identify the target version where it can be verified. Distinguish published and draft callers. Explicitly flag gaps in coverage.',
 test='Ask the team to predict which callers a real change affects. Compare their list with a manually checked report and with the existing API or React view. Look for an overlooked consumer or a substantial reduction in review time.',
 risk='Do not sell another graph to a team already covered by React Studio. Never turn an incomplete scan into a guarantee that deletion is safe.',
 now='Core already exposes recursive consumer IDs. React Studio can trace Dispatch and Execute calls with literal targets. A useful first scope is the remaining version and navigation work for Blazor users. Verify the supported reference types before quoting.',
 refs=[('Existing consumers API',loc('consumer',15)),('React call graph',loc('ctx',31)),('Limits of static discovery',loc('graphedge',10))],
 foot='GitHub labels the earlier author as an organization member. These are two separately written requests, with no evidence of two independent purchasing departments.'),
 dict(name='Choose available activities by tenant or role',area='Embedded Studio',signal='2 requests',title='Can each customer see just the tools they use?',
 why='Software vendors embedding Elsa can use a common configuration instead of maintaining separate designer customizations for different customers.',
 req=[('sI584','Asks for tenant and developer-group control over the activities displayed in Studio, with different integration sets for different customers.'),('D6414','Wants the activity list returned to each user to depend on their permissions or context.')],
 who='The product lead at a SaaS vendor embedding Studio for several customer groups.',
 offer='Let an administrator assign an activity list to a tenant or role, preview it as that audience and check the same result in the designer’s search and picker. An existing workflow must still open without silently losing activities.',
 test='Ask for two redacted activity lists and the last customization they had to maintain. Show two paper versions of the same designer. Ask which customization they could retire and who pays to maintain it.',
 risk='Visibility and execution authorization are different requirements. If the buyer needs enforcement on import, publish or execution, scope that separately. A hidden menu item provides no such guarantee.',
 now='The Blazor picker already filters for browsable activities. The proposed addition is an administrator-managed policy for different audiences. The discussion author later reported completion, so reconfirm the need.',
 refs=[('Activity picker',loc('picker',50)),('Browsable filter',loc('browsable',10)),('Discussion follow-up',reply('D6414',0))],
 foot='I excluded a third person’s follow-up about availability in Studio #584 and both copies of a related request to hide all default activities.',
 more=[('Follow-up in Studio #584',reply('sI584',2)),('Related custom-only request',page('D6953'))]),
 dict(name='Configure linked dropdowns in Studio',area='Custom activities',signal='4 requests',title='Choose a production line, then pick one of its sensors.',
 why='This has the most separate requests in the shortlist. Funding depends on how often a team repeats the work. Someone with only one cascading dropdown may be perfectly happy with a code example.',
 req=[('I4037','Describes production lines and sensors, with choices in one field determined by another.'),('D5641','Wants the first dropdown to trigger an API lookup for the second.'),('sD610','Asks how to create cascading and searchable dropdowns in the designer.'),('D7322','Wants the options provider for one property to depend on a sibling value.')],
 who='An integration team maintaining a library of custom Elsa activities for business users.',
 offer='Configure a linked pair of fields using an approved options provider. Refresh the second list when the first value changes and warn when the previous choice becomes invalid. Start with two fields on the same activity.',
 test='First show the existing refresh example. Then ask how many activities need the same pattern and how much custom code a standard configuration would actually replace.',
 risk='Drop the proposal if the existing handler and a short guide solve the problem. The four authors asked for the behavior. A reusable configuration is our proposed way of delivering it.',
 now='The maintainer describes a supported code-based refresh pattern. Stock configuration and writing a custom handler are different experiences. Test the value of removing that repeated work.',
 refs=[('Supported option refresh',reply('D7322',0)),('Stock editor caveat',reply('D7144',-1)),('UI handler example',reply('D6914',0))],
 foot='The two questions by leostone68 in #5641 and #5666 count once. The request by repulse3 was answered. These posts show how often the question has come up. Current demand is still unknown.'),
 dict(name='Install approved activity packages from a feed',area='Platform operations',signal='3 requests',title='Can we update our custom activities without rebuilding the host?',
 why='Multiple operators could share the cost of a repeatable installation process. A buyer may value fewer host releases, but compatibility, support and overlap with the roadmap make this the costliest idea to validate.',
 req=[('I7310','Wants a low-maintenance way to install custom modules on a managed or self-managed Elsa server.'),('D6390','Describes a stable server with frequently updated custom activities from a NuGet feed.'),('D3158','Proposes a searchable repository for installing third-party activities. This is an older, 2022 request.')],
 who='An integrator or internal platform team responsible for deploying Elsa extensions across installations.',
 offer='For one supported Elsa 3 host, list approved packages from one private feed, select a specific version and verify the installed activities in a test environment after a controlled restart.',
 test='Walk through the last three activity releases with an operator. Compare today’s packaging steps and the current modular host with the proposed process. Ask which host rebuilds and handoffs would disappear.',
 risk='Stop if existing package tooling or the planned upgrade already covers it. Exclude a public marketplace, arbitrary uploads, live upgrades, automatic rollback and migration of in-flight instances.',
 now='The modular server already loads configured directory feeds. The roadmap and a maintainer reply distinguish this from a complete managed installation experience. Confirm the customer’s edition and planned upgrade path first.',
 refs=[('Modular host',loc('packages',61)),('Maintainer’s scope check',reply('D6390',0)),('Marketplace direction',loc('road',197))],
 foot='The private-feed restriction and controlled restart are proposed limits. The three authors differ on discovery, updating and hosting. They have not endorsed one package-management specification.')
]
for i,r in enumerate(items,1):
 r['n']=i
 assert len(set(D[k]['user'].lower() for k,_ in r['req']))==len(r['req'])==int(r['signal'][0])
 r['sources']=[dict(id=k,repo=D[k]['repo'],link=page(k),name=D[k]['user'],date=D[k]['createdAt'][:10],type='Discussion' if D[k]['kind']=='discussions' else 'Issue',number=D[k]['number'],text=s) for k,s in r['req']]
del_item=list(items)
exclusions=[
 ('A general “stuck workflow” detector','Several incident reports describe different runtime faults. Those reports alone do not establish demand for a single diagnostic product. Start with the specific parent-to-child lookup.',[('Example incident',page('I7397')),('Closed fault report',page('I9250'))]),
 ('Workflow OpenAPI and diagram export','Elsa 3 maintainers already describe workflow OpenAPI support and delivery of diagram export. A separate Elsa 4 request must be assessed against that version.',[('OpenAPI in Elsa 3',reply('D6367',0)),('Diagram export',reply('sI585',-1)),('Elsa 4 request',page('fI3974'))]),
 ('Folders, tags and a human task inbox','There are genuine repeated requests here. Foundation already records completed work on these capabilities. Establish a specific unmet deployment need before commissioning a separate Elsa 3 edition.',[('Folders and tags',page('fI3500')),('User tasks and inbox',page('fI3688'))]),
 ('Remember my workflow list and show recent edits','A credible smaller alternative. Rows per page, persisted sorting and last-modified columns overlap only partly. I would test it as a lower-cost improvement if the larger pilots prove too expensive.',[('Core #4836',page('D4836')),('Studio #216',page('sI216')),('Studio #1095',page('sD1095'))])]
totals={r:[sum(d['repo']==r and d['kind']==k for d in D.values())for k in ['issues','discussions']] for r in repos}
assert [sum(c[i] for c in totals.values())for i in [0,1]]==[7923,1394]
assert sum(len(i['sources']) for i in items)==13
brief=dict(items=items,totals=totals,exclusions=exclusions)
Path('evidence.json').write_text(json.dumps(brief,indent=2,ensure_ascii=False))
