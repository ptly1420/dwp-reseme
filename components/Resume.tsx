import React from 'react';
import { RESUME_DATA } from '../constants';
import { Section } from './Section';

export const Resume: React.FC = () => {
  const { personalInfo, education, skills, workExperience, projects, selfEvaluation, awards, hobbies } = RESUME_DATA;

  return (
    <div className="max-w-[210mm] mx-auto bg-white shadow-2xl print:shadow-none print:w-full min-h-screen p-8 md:p-12 print:p-0">
      {/* Header */}
      <header className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2 tracking-wider">{personalInfo.name}</h1>
        <p className="text-lg text-secondary font-medium">{personalInfo.targetRole}</p>
      </header>

      {/* Personal Info Table */}
      <Section title="个人信息">
        <div className="border border-gray-300 rounded-sm overflow-hidden">
          <table className="w-full text-left border-collapse">
            <tbody>
              <tr className="border-b border-gray-200">
                <td className="p-2 border-r border-gray-200 bg-gray-50 font-semibold w-1/6">姓名</td>
                <td className="p-2 border-r border-gray-200 w-1/6">{personalInfo.name}</td>
                <td className="p-2 border-r border-gray-200 bg-gray-50 font-semibold w-1/6">性别</td>
                <td className="p-2 border-r border-gray-200 w-1/6">{personalInfo.gender}</td>
                <td className="p-2 border-r border-gray-200 bg-gray-50 font-semibold w-1/6">年龄</td>
                <td className="p-2 w-1/6">{personalInfo.age}</td>
              </tr>
              <tr className="border-b border-gray-200">
                <td className="p-2 border-r border-gray-200 bg-gray-50 font-semibold">籍贯</td>
                <td className="p-2 border-r border-gray-200">{personalInfo.origin}</td>
                <td className="p-2 border-r border-gray-200 bg-gray-50 font-semibold">现居城市</td>
                <td className="p-2 border-r border-gray-200">{personalInfo.currentCity}</td>
                <td className="p-2 border-r border-gray-200 bg-gray-50 font-semibold">工作年限</td>
                <td className="p-2">{personalInfo.experience}</td>
              </tr>
              <tr className="border-b border-gray-200">
                <td className="p-2 border-r border-gray-200 bg-gray-50 font-semibold">电话</td>
                <td className="p-2 border-r border-gray-200" colSpan={2}>{personalInfo.phone}</td>
                <td className="p-2 border-r border-gray-200 bg-gray-50 font-semibold">电子邮箱</td>
                <td className="p-2" colSpan={2}>{personalInfo.email}</td>
              </tr>
              <tr className="border-b border-gray-200">
                <td className="p-2 border-r border-gray-200 bg-gray-50 font-semibold">求职性质</td>
                <td className="p-2 border-r border-gray-200">{personalInfo.workType}</td>
                <td className="p-2 border-r border-gray-200 bg-gray-50 font-semibold">期望薪资</td>
                <td className="p-2 border-r border-gray-200">{personalInfo.salaryExpectation}</td>
                <td className="p-2 border-r border-gray-200 bg-gray-50 font-semibold">目标地点</td>
                <td className="p-2">{personalInfo.targetLocations.join("，")}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>

      {/* Education */}
      <Section title="教育背景">
        <div className="flex justify-between items-baseline mb-2">
          <h3 className="text-base font-bold text-gray-800">{education.school}</h3>
          <span className="text-gray-600 font-medium">{education.major}</span>
        </div>
        <div className="text-sm text-gray-600">
          <span className="font-semibold text-gray-700">主修课程：</span>
          {education.courses.join("，")}
        </div>
      </Section>

      {/* Skills */}
      <Section title="掌握技能">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
          {skills.map((skill, index) => (
            <div key={index} className="flex text-sm">
              <span className="font-bold text-gray-700 min-w-[100px]">{skill.category}：</span>
              <span className="text-gray-600 flex-1">{skill.items.join("、")}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Work Experience */}
      <Section title="工作经历">
        <div className="space-y-4">
          {workExperience.map((job, index) => (
            <div key={index}>
              <div className="flex justify-between items-center mb-1">
                <h3 className="font-bold text-gray-800">{job.company}</h3>
                <span className="text-sm text-gray-500 font-medium bg-gray-100 px-2 py-0.5 rounded">{job.period}</span>
              </div>
              <div className="flex justify-between items-center mb-2 text-sm">
                <span className="text-gray-700 font-medium">{job.department} | {job.role}</span>
              </div>
              <ul className="list-disc list-inside space-y-1 text-gray-600 ml-1">
                {job.responsibilities.map((resp, i) => (
                  <li key={i} className="pl-2 -indent-2">{resp}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Project Experience */}
      <Section title="项目经验">
        <div className="space-y-5">
          {projects.map((project, index) => (
            <div key={index} className="break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between mb-1">
                <h3 className="font-bold text-gray-800 text-[15px]">{project.name}</h3>
              </div>
              
              {project.techStack && (
                <div className="text-xs text-primary font-medium mb-1.5">
                  技术栈：{project.techStack.join(" + ")}
                </div>
              )}

              <p className="text-sm text-gray-600 mb-2 italic">
                {project.description}
              </p>

              <ul className="list-disc list-inside space-y-1 text-gray-600 ml-1 text-sm">
                {project.responsibilities.map((resp, i) => (
                  <li key={i} className="pl-2 -indent-2 leading-tight">{resp}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Self Evaluation & Awards */}
      <Section title="自我评价与荣誉">
        <div className="space-y-3">
          <div>
            <h4 className="font-bold text-gray-800 text-sm mb-1">自我评价</h4>
             <p className="text-gray-600 text-sm leading-relaxed">
                {selfEvaluation.join(" ")}
             </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
                <h4 className="font-bold text-gray-800 text-sm mb-1">奖励与荣誉</h4>
                <ul className="list-disc list-inside text-gray-600 text-sm">
                {awards.map((award, i) => (
                    <li key={i} className="pl-2 -indent-2">{award}</li>
                ))}
                </ul>
            </div>
             <div>
                <h4 className="font-bold text-gray-800 text-sm mb-1">兴趣爱好</h4>
                <p className="text-gray-600 text-sm">{hobbies}</p>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
};