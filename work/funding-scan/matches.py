from look import *
patterns={
 'Swagger':'(swagger|open[ -]?api).{0,95}(activity|Http ?Endpoint|workflow endpoint)|(?:activity|Http ?Endpoint|workflow endpoint).{0,100}(swagger|open[ -]?api)',
 'Folders':'(folder|categor(y|ies)|tag(s|ging)?|group(ing)?).{0,45}workflow definitions?|workflow definitions?.{0,60}(folder|categor(y|ies)|tag(s|ging)?\\b|grouping)|organiz(e|ing) workflows',
 'Debug':'break[ -]?point|step.by.step debug|step through|debugger',
 'Diff':'\\bdiff\\b|compar(e|ison|ing).{0,40}(versions?|definitions?)|(?:version|definition).{0,30}compar(e|ison|ing)|track (changes|who)',
 'Images':'(export|save|download|generat|print|creat).{0,50}(png|svg|image|diagram|pdf|screenshot)|print (a |the )?(workflow|flowchart)|workflow.{0,30}(image|snapshot|screenshot) export',
 'Migrate':'(migrat|upgrad|updat|switch).{0,55}(running|active|long.running|existing|suspended|in.flight) (workflow|instance)|(running|active|existing|suspended) (workflow|instance).{0,50}(new(er)? version|latest version|migrat|upgrad)|version migration|migrat.{0,14}instances',
 'Dropdowns':'cascad(ing|e)|depend(ent|ing).{0,45}(dropdown|drop.down|input value|another input)|options.{0,60}(other input|another input|previous input|another field)|(?:another|other) (input|propert|field).{0,40}(options|items|drop.?down)',
 'Hide':'(hide|restrict|limit|visibilit|disabl|specific|filter).{0,35}(activities|toolbox|activity picker|activity types)|activit(y|ies).{0,26}(by role|permission|per tenant|visib|availability)',
 'TenantACL':'(access|permissions?|roles?|restrict|authoriz|secur|forbid).{0,60}(certain workflows|some workflows|specific workflow|individual workflow|to (a )?workflow definitions?)|(view|access|see|show).{0,22}(own workflows|only their|only the workflows|only specific workflows)|per.workflow (permission|access)',
 'Promote':'ci.?cd|[Vv]ersion control|source control|promot.{0,20}(workflow|production)|dev.{0,20}(staging|prod|uat)|git (repository|repo|integration)',
 'Retention':'(retention|cleanup|clean.up|purge).{0,50}(workflow instance|log record|history|executions?|finished|completed)|(workflow instances|history|executions|database).{0,55}(cleanup|retention|purge)|disable.{0,26}(logging|execution log|journal|persisting|recording)',
 'UserTasks':'(human|user) tasks?|human (intervention|interaction|approval)|assigned to (users?|a user|a group|a specific user)|task inbox',
 'Versioned':'activit(y|ies) versioning|version(ing)?.{0,18}(?:of )?(custom )?activit(y|ies)|different versions of (an? )?activit(y|ies)',
 'Search':'search.{0,50}(in all|inside|across|within|text|activities in|activity name|for activities)|find all workflows|across all workflow|where.used',
 'Webhook':'retry (strategy|policy|mechanism|failed|logic)|automatic (retry|retries)|retry (a|the|an) (failed|faulted|activity)|retry.{0,28}(exception|faulted activit|on failure)',
 'Timer':'(timer|bookmark|user task|runtask|waitfor|wait for event|signal).{0,35}(timeout|time out|expiry|expire)|timeout.{0,38}(bookmark|runtask|wait for event|user task)',
}
if __name__=='__main__':
 for name,pat in patterns.items():
  g=[d for d in D.values() if other(d) and d['user']!='elsa-workflows-bot' and re.search(r'^(s|e)?[DI]',d['id']) and re.search(pat,norm(d['title']+' '+d['body'])[:5000],re.I)]
  g.sort(key=lambda d:d['createdAt'],reverse=True)
  print(name,len(g),' '.join(d['id']+' '+norm(d['title'])[:26]+' |' for d in g[:15]))
