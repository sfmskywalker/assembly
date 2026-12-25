"""Re-run the two original brochures' interaction checks on the combined edition."""
from pathlib import Path
import subprocess
w=Path(__file__).resolve().parent
def run():
    processes=[]
    for group,file,original in [('brochure','test','what-would-you-start'),('platform','check','inside-the-platform')]:
        code=(w.parent/group/(file+'.cjs')).read_text().replace('outputs/'+original+'.html','outputs/autonomous-organizations.html')
        code=code.replace('work/'+group+'/', 'work/combined/regression-'+group+'/')
        code=code.replace("await p.goto(url(", "await p.context().setOffline(true);await p.goto(url(")
        if group=='platform':
            code=code.replace("$('#next')","$('#nextLayer')")
        target=w/('regression-'+group+'.cjs')
        target.write_text(code)
        (w/('regression-'+group)).mkdir(exist_ok=True)
        processes.append(subprocess.Popen(['node',str(target)]))
    assert [p.wait() for p in processes]==[0,0]
if __name__=='__main__':run()
