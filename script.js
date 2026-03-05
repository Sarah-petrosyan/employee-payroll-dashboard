const employees = [
    { id: 1,  name: "Aram",   age: 24, city: "Yerevan", dept: "Engineering", salary: 420000, isRemote: true,  hiredAt: "2023-02-15", skills: ["JS","React"],         projects: 2,  performance: 86, managerId: 11, contacts: { email: "aram@acme.am",   phone: "091-000001" } },
    { id: 2,  name: "Mane",   age: 31, city: "Gyumri",  dept: "Design",      salary: 380000, isRemote: false, hiredAt: "2021-09-01", skills: ["Figma","Illustrator"], projects: 5,  performance: 92, managerId: 12, contacts: { email: "mane@acme.am",   phone: "093-000002" } },
    { id: 3,  name: "Suren",  age: 27, city: "Vanadzor",dept: "Engineering", salary: 510000, isRemote: true,  hiredAt: "2020-06-10", skills: ["JS","Node","SQL"],     projects: 7,  performance: 74, managerId: 11, contacts: { email: "suren@acme.am",  phone: "095-000003" } },
    { id: 4,  name: "Lilit",  age: 22, city: "Yerevan", dept: "HR",          salary: 260000, isRemote: false, hiredAt: "2024-03-20", skills: ["Excel","Hiring"],      projects: 1,  performance: 81, managerId: 13, contacts: { email: "lilit@acme.am",  phone: "094-000004" } },
    { id: 5,  name: "Tigran", age: 35, city: "Yerevan", dept: "Sales",       salary: 600000, isRemote: true,  hiredAt: "2019-11-05", skills: ["Negotiation","CRM"],   projects: 9,  performance: 88, managerId: 14, contacts: { email: "tigran@acme.am", phone: "044-000005" } },
    { id: 6,  name: "Sona",   age: 29, city: "Ijevan",  dept: "Design",      salary: 340000, isRemote: true,  hiredAt: "2022-01-12", skills: ["Figma","Branding"],    projects: 3,  performance: 69, managerId: 12, contacts: { email: "sona@acme.am",   phone: "096-000006" } },
    { id: 7,  name: "Davit",  age: 41, city: "Yerevan", dept: "Engineering", salary: 900000, isRemote: false, hiredAt: "2017-04-18", skills: ["Go","K8s","Cloud"],    projects: 11, performance: 95, managerId: 11, contacts: { email: "davit@acme.am",  phone: "099-000007" } },
    { id: 8,  name: "Anna",   age: 26, city: "Gyumri",  dept: "Support",     salary: 220000, isRemote: false, hiredAt: "2024-07-08", skills: ["Helpdesk","English"],  projects: 1,  performance: 78, managerId: 15, contacts: { email: "anna@acme.am",   phone: "098-000008" } },
    { id: 9,  name: "Karen",  age: 33, city: "Yerevan", dept: "Marketing",   salary: 480000, isRemote: true,  hiredAt: "2020-01-30", skills: ["SEO","Content"],       projects: 6,  performance: 83, managerId: 16, contacts: { email: "karen@acme.am",  phone: "091-000009" } },
    { id:10, name: "Rita",   age: 28, city: "Hrazdan", dept: "Marketing",   salary: 370000, isRemote: false, hiredAt: "2021-03-25", skills: ["SMM","Copy"],          projects: 4,  performance: 72, managerId: 16, contacts: { email: "rita@acme.am",   phone: "093-000010" } },
    { id:11, name: "Narek",  age: 39, city: "Yerevan", dept: "Engineering", salary: 1100000,isRemote: true,  hiredAt: "2015-10-02", skills: ["Architecture","JS"],   projects: 12, performance: 90, managerId: null, contacts: { email: "narek@acme.am", phone: "055-000011" } },
    { id:12, name: "Mariam", age: 36, city: "Yerevan", dept: "Design",      salary: 700000, isRemote: true,  hiredAt: "2018-05-11", skills: ["UX","Figma"],          projects: 8,  performance: 93, managerId: null, contacts: { email: "mariam@acme.am",phone: "043-000012" } },
    { id:13, name: "Artur",  age: 45, city: "Abovyan", dept: "HR",          salary: 520000, isRemote: false, hiredAt: "2016-08-22", skills: ["Org","Policy"],        projects: 5,  performance: 80, managerId: null, contacts: { email: "artur@acme.am", phone: "041-000013" } },
    { id:14, name: "Ella",   age: 32, city: "Yerevan", dept: "Sales",       salary: 650000, isRemote: true,  hiredAt: "2019-02-14", skills: ["CRM","Pitch"],         projects: 10, performance: 87, managerId: null, contacts: { email: "ella@acme.am",  phone: "077-000014" } },
    { id:15, name: "Levon",  age: 30, city: "Vanadzor",dept: "Support",     salary: 280000, isRemote: true,  hiredAt: "2022-10-05", skills: ["Helpdesk","SQL"],      projects: 2,  performance: 76, managerId: null, contacts: { email: "levon@acme.am", phone: "070-000015" } },
    { id:16, name: "Hasmik", age: 25, city: "Yerevan", dept: "Design",      salary: 310000, isRemote: false, hiredAt: "2023-11-29", skills: ["Figma","Motion"],      projects: 2,  performance: 85, managerId: 12, contacts: { email: "hasmik@acme.am", phone: "093-000016" } },

    // ------------------ NEW EMPLOYEES ------------------ //

    { id:17, name: "Gor",     age: 29, city: "Goris",   dept: "Engineering", salary: 550000, isRemote: true,  hiredAt: "2022-04-10", skills: ["Python","Django"],      projects: 4,  performance: 88, managerId: 11, contacts: { email: "gor@acme.am",    phone: "093-000017" } },
    { id:18, name: "Marine",  age: 34, city: "Sevan",   dept: "HR",          salary: 300000, isRemote: false, hiredAt: "2023-01-18", skills: ["Hiring","Training"],    projects: 2,  performance: 79, managerId: 13, contacts: { email: "marine@acme.am", phone: "094-000018" } },
    { id:19, name: "Erik",    age: 28, city: "Yerevan", dept: "Sales",       salary: 590000, isRemote: true,  hiredAt: "2020-09-05", skills: ["CRM","Negotiation"],    projects: 6,  performance: 84, managerId: 14, contacts: { email: "erik@acme.am",   phone: "095-000019" } },
    { id:20, name: "Tatev",   age: 23, city: "Hrazdan", dept: "Support",     salary: 240000, isRemote: false, hiredAt: "2024-02-14", skills: ["Helpdesk","English"],   projects: 1,  performance: 82, managerId: 15, contacts: { email: "tatev@acme.am",  phone: "098-000020" } },
    { id:21, name: "Vahe",    age: 37, city: "Yerevan", dept: "Marketing",   salary: 520000, isRemote: true,  hiredAt: "2019-04-28", skills: ["SEO","Analytics"],       projects: 7,  performance: 89, managerId: 16, contacts: { email: "vahe@acme.am",   phone: "091-000021" } },
    { id:22, name: "Silva",   age: 26, city: "Vanadzor",dept: "Design",      salary: 360000, isRemote: true,  hiredAt: "2023-06-12", skills: ["Branding","Figma"],     projects: 3,  performance: 74, managerId: 12, contacts: { email: "silva@acme.am",  phone: "099-000022" } },
    { id:23, name: "Arsen",   age: 42, city: "Gyumri",  dept: "Engineering", salary: 750000, isRemote: true,  hiredAt: "2016-11-07", skills: ["DevOps","AWS"],         projects: 9,  performance: 91, managerId: 11, contacts: { email: "arsen@acme.am",  phone: "055-000023" } },
    { id:24, name: "Liana",   age: 27, city: "Artashat",dept: "Marketing",   salary: 350000, isRemote: false, hiredAt: "2022-08-19", skills: ["Copy","SMM"],           projects: 3,  performance: 80, managerId: 16, contacts: { email: "liana@acme.am",  phone: "094-000024" } },
    { id:25, name: "Hakob",   age: 33, city: "Yerevan", dept: "Sales",       salary: 610000, isRemote: false, hiredAt: "2018-12-03", skills: ["Pitch","CRM"],          projects: 7,  performance: 85, managerId: 14, contacts: { email: "hakob@acme.am",  phone: "044-000025" } },
    { id:26, name: "Nune",    age: 24, city: "Armavir", dept: "Support",     salary: 230000, isRemote: true,  hiredAt: "2024-05-27", skills: ["Helpdesk","Excel"],     projects: 1,  performance: 77, managerId: 15, contacts: { email: "nune@acme.am",   phone: "043-000026" } },
    { id:27, name: "Edgar",   age: 38, city: "Yerevan", dept: "Engineering", salary: 670000, isRemote: true,  hiredAt: "2019-07-15", skills: ["Java","Spring"],        projects: 8,  performance: 90, managerId: 11, contacts: { email: "edgar@acme.am",  phone: "091-000027" } },
    { id:28, name: "Alina",   age: 32, city: "Kapan",   dept: "HR",          salary: 310000, isRemote: false, hiredAt: "2021-10-30", skills: ["Hiring","Docs"],        projects: 3,  performance: 82, managerId: 13, contacts: { email: "alina@acme.am",  phone: "095-000028" } },
    { id:29, name: "Mark",    age: 29, city: "Yerevan", dept: "Design",      salary: 390000, isRemote: true,  hiredAt: "2020-03-09", skills: ["UX","Illustrator"],     projects: 4,  performance: 88, managerId: 12, contacts: { email: "mark@acme.am",   phone: "098-000029" } },
    { id:30, name: "Tatevik", age: 40, city: "Gyumri",  dept: "Marketing",   salary: 500000, isRemote: true,  hiredAt: "2018-09-14", skills: ["Content","Strategy"],   projects: 6,  performance: 87, managerId: 16, contacts: { email: "tatevik@acme.am",phone: "093-000030" } },
// ------------------ EXTRA EMPLOYEES (31–50) ------------------ //

    { id:31, name: "Arpi", age: 27, city: "Yerevan", dept: "Design", salary: 360000, isRemote: true, hiredAt: "2023-05-20", skills: ["Figma","UI"], projects: 3, performance: 84, managerId: 12, contacts: { email: "arpi@acme.am", phone: "093-000031" } },

    { id:32, name: "Samvel", age: 44, city: "Abovyan", dept: "Engineering", salary: 820000, isRemote: false, hiredAt: "2016-02-11", skills: ["C#","Azure"], projects: 9, performance: 90, managerId: 11, contacts: { email: "samvel@acme.am", phone: "094-000032" } },

    { id:33, name: "Kristine", age: 25, city: "Hrazdan", dept: "Support", salary: 250000, isRemote: true, hiredAt: "2024-08-02", skills: ["Helpdesk","English"], projects: 1, performance: 79, managerId: 15, contacts: { email: "kristine@acme.am", phone: "091-000033" } },

    { id:34, name: "Harutyun", age: 39, city: "Gyumri", dept: "Sales", salary: 640000, isRemote: true, hiredAt: "2019-01-29", skills: ["Negotiation","CRM"], projects: 8, performance: 89, managerId: 14, contacts: { email: "harutyun@acme.am", phone: "095-000034" } },

    { id:35, name: "Tamara", age: 31, city: "Vanadzor", dept: "Marketing", salary: 450000, isRemote: false, hiredAt: "2021-04-10", skills: ["SMM","Copy"], projects: 5, performance: 82, managerId: 16, contacts: { email: "tamara@acme.am", phone: "093-000035" } },

    { id:36, name: "Edmon", age: 26, city: "Yerevan", dept: "Engineering", salary: 520000, isRemote: true, hiredAt: "2022-03-14", skills: ["JS","Node","Docker"], projects: 4, performance: 87, managerId: 11, contacts: { email: "edmon@acme.am", phone: "096-000036" } },

    { id:37, name: "Gohar", age: 30, city: "Ijevan", dept: "HR", salary: 310000, isRemote: false, hiredAt: "2023-09-07", skills: ["Docs","Onboarding"], projects: 2, performance: 78, managerId: 13, contacts: { email: "gohar@acme.am", phone: "099-000037" } },

    { id:38, name: "Robert", age: 34, city: "Yerevan", dept: "Engineering", salary: 710000, isRemote: true, hiredAt: "2020-05-19", skills: ["PHP","Laravel","MySQL"], projects: 7, performance: 91, managerId: 11, contacts: { email: "robert@acme.am", phone: "055-000038" } },

    { id:39, name: "Lusine", age: 28, city: "Armavir", dept: "Design", salary: 330000, isRemote: true, hiredAt: "2022-11-23", skills: ["UI","Illustrator"], projects: 3, performance: 83, managerId: 12, contacts: { email: "lusine@acme.am", phone: "098-000039" } },

    { id:40, name: "Ashot", age: 42, city: "Sevan", dept: "Support", salary: 270000, isRemote: false, hiredAt: "2023-10-30", skills: ["Helpdesk","Networking"], projects: 2, performance: 76, managerId: 15, contacts: { email: "ashot@acme.am", phone: "093-000040" } },

    { id:41, name: "Mariam", age: 33, city: "Yerevan", dept: "Sales", salary: 590000, isRemote: true, hiredAt: "2020-07-21", skills: ["CRM","Pitch"], projects: 6, performance: 88, managerId: 14, contacts: { email: "mariam.s@acme.am", phone: "044-000041" } },

    { id:42, name: "Karen", age: 29, city: "Kapan", dept: "Engineering", salary: 560000, isRemote: true, hiredAt: "2021-12-05", skills: ["Java","Spring","SQL"], projects: 5, performance: 84, managerId: 11, contacts: { email: "karen.dev@acme.am", phone: "099-000042" } },

    { id:43, name: "Ella", age: 24, city: "Gyumri", dept: "Design", salary: 290000, isRemote: false, hiredAt: "2024-01-14", skills: ["Figma","Branding"], projects: 2, performance: 80, managerId: 12, contacts: { email: "ella.d@acme.am", phone: "091-000043" } },

    { id:44, name: "Narek", age: 38, city: "Ejmiatsin", dept: "Marketing", salary: 480000, isRemote: true, hiredAt: "2020-06-27", skills: ["Content","Analytics"], projects: 5, performance: 86, managerId: 16, contacts: { email: "narek.mkt@acme.am", phone: "095-000044" } },

    { id:45, name: "Ani", age: 26, city: "Yerevan", dept: "HR", salary: 320000, isRemote: false, hiredAt: "2023-12-03", skills: ["Interviewing","Docs"], projects: 1, performance: 81, managerId: 13, contacts: { email: "ani.hr@acme.am", phone: "094-000045" } },

    { id:46, name: "Vladimir", age: 40, city: "Yerevan", dept: "Engineering", salary: 880000, isRemote: true, hiredAt: "2018-08-12", skills: ["DevOps","Kubernetes"], projects: 10, performance: 92, managerId: 11, contacts: { email: "vlad@acme.am", phone: "093-000046" } },

    { id:47, name: "Tigran", age: 31, city: "Gyumri", dept: "Support", salary: 260000, isRemote: false, hiredAt: "2024-04-15", skills: ["Helpdesk","Hardware"], projects: 2, performance: 75, managerId: 15, contacts: { email: "tigran.sp@acme.am", phone: "091-000047" } },

    { id:48, name: "Meline", age: 35, city: "Dilijan", dept: "Design", salary: 410000, isRemote: true, hiredAt: "2021-11-09", skills: ["UX","UI","Figma"], projects: 5, performance: 89, managerId: 12, contacts: { email: "meline@acme.am", phone: "099-000048" } },

    { id:49, name: "Gevorg", age: 36, city: "Yerevan", dept: "Marketing", salary: 530000, isRemote: true, hiredAt: "2019-03-18", skills: ["SMM","Strategy"], projects: 7, performance: 87, managerId: 16, contacts: { email: "gevorg@acme.am", phone: "055-000049" } },

    { id:50, name: "Seda", age: 28, city: "Vanadzor", dept: "Sales", salary: 620000, isRemote: true, hiredAt: "2020-10-01", skills: ["Negotiation","CRM"], projects: 6, performance: 88, managerId: 14, contacts: { email: "seda@acme.am", phone: "044-000050" } },
];


const $=el=>document.querySelector(el)


function informationUpdate(value){
    let listEl=$('#tbody')
    listEl.innerHTML=''
    value.forEach(res=>{
        listEl.innerHTML+=`
        <tr>
            <td>
              <div class="fw-semibold">${res.name}</div>
              <div class="small text-muted">${res.age}</div>
            </td>
            <td>${res.dept}</td>
            <td>${res.city}</td>
            <td class="text-end">${res.salary}</td>
            <td class="text-center"><span class="badge text-bg-secondary">${res.isRemote?'remote':'onsite'}</span></td>
            <td class="text-center">${res.projects}</td>
            <td class="text-center">${res.performance}</td>
            <td>${res.hiredAt}<div class="small text-muted"></div></td>
            <td>
            ${res.skills.map(val=>` <span class="badge rounded-pill badge-skill me-1">${val}</span>`).join(' ')}
            </td>
            <td class="text-end">
              <button class="btn btn-sm btn-primary" data-id="${res.id} data-action="detail">
                <i class="bi bi-eye"></i> View
              </button>
            </td>
          </tr>
        `
    })

}
const filter={
    q: null,
    dept: null,
    city: null,
    remote: null,
    sort: 'name.asc',
}
filterList()

$('#q').oninput = function () {
    filter.q = this.value.trim().toLowerCase() || null
    filterList()
}

$('#dept').oninput = function () {
    filter.dept = this.value === "" ? null : this.value
    filterList()
}

$('#city').oninput = function () {
    filter.city = this.value === "" ? null : this.value
    filterList()
}

$('#remote').oninput = function () {
    filter.remote = this.value === "" ? null : (this.value==="true")
    filterList()
}

$('#sortBy').oninput = function () {
    filter.sort = this.value
    filterList()
}

function filterList(){
    const kpi={
        salary:0,
        count:0,
        avg:0,
        remoteCount:0,
        remotePercent:0,
        performanceSum: 0
    }
    let data=employees.filter(res=>{
        let value=(
            (filter.q === null || res.name.toLowerCase().includes(filter.q))
            && (filter.dept === null || res.dept === filter.dept)
            && (filter.city === null || res.city === filter.city)
            && (filter.remote === null || res.isRemote === filter.remote)

        )

        if (value) {
            kpi.count++;
            kpi.salary += res.salary
            kpi.performanceSum += res.performance

            if (res.isRemote) {
                kpi.remoteCount++
            }
        }
        return value
    })

    kpi.avg = kpi.count
        ? kpi.salary / kpi.count : 0

    kpi.remotePercent = kpi.count
        ? Math.round((kpi.remoteCount / kpi.count) * 100) : 0

    kpi.performanceAvg = kpi.count
        ? Math.round(kpi.performanceSum / kpi.count) : 0

    let kpiEl=$('#kpi')
    kpiEl.innerHTML=''
    kpiEl.innerHTML=`
<section class="row g-3 mb-3">
    <div class="col-12 col-md-3">
      <div class="card kpi-card shadow-sm">
        <div class="card-body">
          <div class="text-muted mb-1">Total Payroll</div>
          <div class="value" id="kpi-total">${kpi.salary}</div>
          <div class="small text-muted">AMD</div>
        </div>
      </div>
    </div>
    <div class="col-12 col-md-3">
      <div class="card kpi-card shadow-sm">
        <div class="card-body">
          <div class="text-muted mb-1">Average / Median</div>
          <div class="value"><span id="kpi-avg">${kpi.avg}</span> <span class="text-muted">/</span> <span id="kpi-median">450,000</span></div>
          <div class="small text-muted">salary (AMD)</div>
        </div>
      </div>
    </div>
    <div class="col-12 col-md-3">
      <div class="card kpi-card shadow-sm">
        <div class="card-body">
          <div class="text-muted mb-1">Remote Percent</div>
          <div class="value"><span id="kpi-remote">${kpi.remotePercent}</span><span class="small text-muted">%</span></div>
          <div class="small text-muted">remote / total</div>
        </div>
      </div>
    </div>
    <div class="col-12 col-md-3">
      <div class="card kpi-card shadow-sm">
        <div class="card-body">
          <div class="text-muted mb-1">Average Performance</div>
          <div class="value" id="kpi-perf">${kpi.performanceAvg}</div>
          <div class="small text-muted">0–100</div>
        </div>
      </div>
    </div>
  </section>
`

    if(filter.sort==='name.asc'){
        data.sort((a,b)=>a.name.localeCompare(b.name))
    }else  if(filter.sort==='name.desc'){
        data.sort((a,b)=>b.name.localeCompare(a.name))
    }else  if(filter.sort==='salary.asc'){
        data.sort((a,b)=>a.salary-b.salary)
    }else  if(filter.sort==='salary.desc'){
        data.sort((a,b)=>b.salary-a.salary)
    }else if (filter.sort==='performance.desc'){
        data.sort((a,b)=>b.performance-a.performance)
    }else if (filter.sort==='performance.asc'){
        data.sort((a,b)=>a.performance-b.performance)
    }else if (filter.sort==='hiredAt.desc'){
            data.sort((a,b)=>b.hiredAt.localeCompare(a.hiredAt))
    }else if (filter.sort==='hiredAt.asc'){
        data.sort((a,b)=>a.hiredAt.localeCompare(b.hiredAt))
    }
    informationUpdate(data)
}





// const arr=[5,7,2,3,6]
//a=0
//b=6 //current
//res=3
// arr.sort((a,b)=>a-b)//[2,3,5,6,7,] if it is bigger than 0 it goes to the left
// if it is less than 0 it goes to the right in descending order
// console.log(arr)