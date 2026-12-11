/// <reference path="./subjects/Cpp.ts" />
/// <reference path="./subjects/Java.ts" />
/// <reference path="./subjects/React.ts" />

namespace Subjects {
  export const cpp: Cpp = new Cpp();
  export const java: Java = new Java();
  export const react: React = new React();
  export const cTeacher: Teacher = {
    firstName: 'John',
    lastName: 'Doe',
    experienceTeachingC: 10,
  };

  console.log('C++');
  cpp.setTeacher = cTeacher;
  console.log(cpp.getRequirements());
  console.log(cpp.getAvailableTeacher());

  console.log('Java');
  java.setTeacher = cTeacher;
  console.log(java.getRequirements());
  console.log(java.getAvailableTeacher());

  console.log('React');
  react.setTeacher = cTeacher;
  console.log(react.getRequirements());
  console.log(react.getAvailableTeacher());
}

declare const module: { exports: typeof Subjects };

if (typeof module !== 'undefined') {
  module.exports = Subjects;
}
