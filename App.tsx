
import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import StrategicReport from './components/StrategicReport';
import ActionPlan from './components/ActionPlan';

enum Tab {
  DASHBOARD = 'dashboard',
  STRATEGIC = 'strategic',
  ACTION_PLAN = 'action_plan',
}

const MetarhLogo = ({ className = "w-full h-auto" }: { className?: string }) => (
  <svg id="Camada_1" data-name="Camada 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 237.39 237.4" className={className}>
    <path fill="currentColor" d="M34.39,170.39c3.89,1.38,5.5,1.9,7.75.51,1.18-.78,2.54-2.08,4.57-4.09,4.31-4.25,5.23-5.53,4.39-8.77-1.01-2.19-1.76-4.47-2.2-6.81-.03-.15-.05-.29-.08-.44-.12-.69-.21-1.39-.28-2.09-.02-.2-.04-.39-.06-.58-.06-.81-.1-1.62-.09-2.43,0-.22.02-.44.03-.67.02-.58.05-1.16.1-1.73.03-.35.07-.71.11-1.06.06-.44.13-.88.2-1.31.28-1.64.71-3.25,1.27-4.84.02-.07.04-.14.07-.2h0c1.43-3.92,3.69-7.6,6.86-10.73.06-.06.12-.11.18-.17,0,0,0,0,0,0,.01-.01.02-.02.04-.03.4-.39.81-.76,1.22-1.12.36-.32.73-.62,1.11-.92,0,0,.02-.01.02-.02,3.71-2.93,8-4.83,12.47-5.67.15-.03.29-.05.44-.08.69-.12,1.39-.21,2.09-.28.2-.02.39-.04.58-.06.52-.04,1.05-.05,1.58-.06.14,0,.27-.02.41-.02.06,0,.12,0,.17,0,.09,0,.18-.01.27-.01.03,0,.07,0,.1,0,.03,0,.06,0,.09,0,.78,0,1.56.04,2.34.11.34.03.68.08,1.02.12.41.05.82.11,1.22.18.49.08.97.17,1.46.28.12.03.23.06.34.08,5.08,1.18,9.89,3.71,13.79,7.66.26.26.49.54.74.81.26.28.51.55.76.84.1.12.2.24.3.36,2.39,2.86,4.14,6.08,5.27,9.46h0s.02.08.03.12c.17.52.34,1.05.48,1.58.12.43.22.87.32,1.3.08.36.17.72.23,1.08.13.72.23,1.45.31,2.18.03.24.04.47.06.71.05.64.08,1.28.09,1.93,0,.21.01.42.01.64,0,.78-.04,1.56-.11,2.34-.03.34-.08.68-.12,1.02-.05.41-.11.82-.18,1.22-.08.49-.17.97-.28,1.46-.03.12-.06.23-.08.34-.48,2.06-1.19,4.06-2.11,5.99-.44,1.76-.37,2.98.55,4.46.78,1.18,2.08,2.54,4.09,4.57,4.88,4.95,5.84,5.43,10.38,3.91,2.26-.9,4.6-1.5,6.96-1.8.22-.03.44-.05.66-.07.6-.06,1.21-.12,1.81-.15.72-.03,1.44-.04,2.16-.02.14,0,.28.01.42.02,3.47.15,6.91.92,10.16,2.3,2.52.82,3.94.95,5.76-.17,1.18-.78,2.54-2.08,4.57-4.09,5.36-5.29,5.48-5.97,3.49-11.58-.95-2.68-1.48-5.47-1.6-8.28-.02-.16-.05-.32-.07-.48-.03-.25-.05-.51-.07-.76-.06-.69-.09-1.38-.1-2.08,0-.23-.01-.45-.01-.68,0-.84.04-1.68.12-2.51.03-.37.09-.73.13-1.1.05-.44.11-.87.19-1.31.09-.52.18-1.05.3-1.57.03-.12.06-.25.09-.37,1.25-5.46,3.94-10.63,8.15-14.83,2.49-2.48,5.29-4.42,8.27-5.88,7.47-3.73,16.03-4.2,23.75-1.41,4.14,1.49,5.86,2.05,8.25.56,1.25-.83,2.71-2.24,4.87-4.39,5.71-5.69,5.83-6.41,3.71-12.45-3.88-11.03-1.32-23.79,7.46-32.54,1.49-1.48,3.1-2.76,4.8-3.87C203.05,25.45,164.54.5,120.02,0,54.47-.72.74,51.83,0,117.38c-.22,19.47,4.27,37.89,12.39,54.19,6.94-3.33,14.84-3.75,21.99-1.18Z"/>
    <path fill="currentColor" d="M229.78,117.57c-4.14-1.49-5.86-2.05-8.25-.56-1.25.83-2.71,2.24-4.87,4.39-5.71,5.69-5.83,6.41-3.71,12.45,3.88,11.03,1.32,23.79-7.46,32.54-4.46,4.45-10.01,7.23-15.82,8.33-.16.03-.31.05-.47.08-.74.13-1.48.23-2.22.3-.21.02-.41.05-.62.06-.34.03-.69.02-1.03.04-4.26.47-8.59,0-12.68-1.46-3.89-1.38-5.5-1.9-7.75-.51-1.18.78-2.54,2.08-4.57,4.09-4.66,4.6-5.36,5.71-4.16,9.61.82,1.93,1.42,3.93,1.81,5.97.03.15.05.29.08.44.12.69.21,1.39.28,2.09.02.2.04.39.06.59.02.22.01.44.03.66.01.2.01.39.02.59.01.39.05.78.05,1.17,0,.1,0,.2-.01.3-.07,7.41-2.98,14.8-8.67,20.42-4.19,4.14-9.4,6.73-14.86,7.75-.15.03-.29.05-.44.08-.69.12-1.39.21-2.09.28-.2.02-.39.04-.59.06-.81.06-1.62.1-2.43.09-.06,0-.12,0-.18,0-.05,0-.11,0-.16,0-.78,0-1.56-.04-2.34-.11-.34-.03-.68-.08-1.02-.12-.41-.05-.81-.11-1.22-.17-.49-.08-.97-.17-1.46-.28-.12-.03-.23-.06-.34-.08-5.08-1.18-9.89-3.71-13.79-7.66-2.31-2.34-4.12-4.97-5.47-7.77-1.54-3.12-2.45-6.44-2.8-9.81,0-.05-.02-.09-.02-.14,0-.08-.01-.15-.02-.23-.05-.59-.09-1.18-.1-1.78,0-.21-.03-.42-.03-.64,0-.21-.01-.42-.01-.63,0-.19.02-.37.03-.56,0-.09,0-.19,0.01-.28.02-.5.03-1,.07-1.5.03-.34.08-.68.12-1.02.05-.41.11-.81.17-1.22.08-.49.17-.97.28-1.46.03-.12.06-.23.08-.34.41-1.76.99-3.49,1.73-5.17.68-2.24.73-3.58-.32-5.28-.78-1.18-2.08-2.54-4.09-4.57-4.65-4.71-5.73-5.37-9.73-4.12-3.3,1.39-6.78,2.14-10.28,2.24-.64.03-1.27.03-1.91.02-.06,0-.13,0-.19,0-3.73-.12-7.44-.96-10.91-2.51-2.15-.64-3.47-.66-5.13.37-1.18.78-2.54,2.08-4.57,4.09-5.36,5.29-5.48,5.97-3.49,11.58,3.08,8.68,1.8,18.51-3.66,26.26,19.29,14.13,43.01,22.59,68.75,22.87,65.55.73,119.28-51.82,120.01-117.37,0-.27,0-.54,0-.8-2.58-.23-5.14-.75-7.61-1.64Z"/>
  </svg>
);

const LibbsLogoGreen = ({ className = "w-40 h-auto opacity-90" }: { className?: string }) => (
  <svg version="1.1" id="Camada_1" xmlns="http://www.w3.org/2000/svg" x="0px" y="0px"
     viewBox="0 0 1920 1080" className={className}>
    <path fill="#23C12E" d="M1281.8,408.1c-39.4-22.5-117.1-26.8-155.2,26.1V247.8h-77V662c0,1.8,0,3.5,0,5.1V681
      c0,14.5,9.8,27.4,23.9,30.7c24.6,5.9,50,9.5,76.1,10.5h35.6v-0.1c15.3,0,29.6-1.6,42.7-4.6C1380.4,683.8,1393.8,471.9,1281.8,408.1
       M1190.1,672.6c-19.4,5.2-44.9,4.1-63.6-2.2L1127,501c-1.4-72.8,148.5-92,148.5,50.1C1275.5,623.8,1230.8,661.8,1190.1,672.6"/>
    <path fill="#23C12E" d="M942.1,408.1c-39.4-22.5-117.1-26.8-155.2,26.1V247.8h-77V662c0,1.8,0,3.5,0,5.1V681
      c0,14.5,9.8,27.4,23.9,30.7c24.6,5.9,50,9.5,76.1,10.5h35.6v-0.1c15.3,0,29.6-1.6,42.7-4.6C1040.8,683.8,1054.1,471.9,942.1,408.1
       M850.4,672.6c-19.4,5.2-44.9,4.1-63.6-2.2l0.5-169.4c-1.4-72.8,148.5-92,148.5,50.1C935.9,623.8,891.1,661.8,850.4,672.6"/>
    <path fill="#23C12E" d="M1385.6,701.6c31.2,12.6,66.4,20.6,100.8,20.6c68.2,0,132.5-36,132.5-102.7c0-44.8-49.6-68.9-84.9-84.1
      c-50.5-21.8-85-37.4-83.2-67.5c3-51.2,130.2-7.1,145.6,4.7l-0.7-59.5c-19.3-9.9-55.7-20.4-86.3-20.4c-75.7,0-130,32.4-130.2,97.4
      c-0.4,87.2,163.8,98.4,160.3,151c-3.8,57.2-126.3,14.1-154-0.5V701.6z"/>
    <path fill="#23C12E" d="M379.1,643V247h-78V643v39c0,17.5,14.2,31.7,31.6,31.7h46.4h155.3V643H379.1z"/>
    <path fill="#23C12E" d="M652.6,392.4H576v321.7h76.5V392.4z M569.3,319.2c0-23.2,19.1-42.1,42.7-42.1c23.6,0,42.7,18.8,42.7,42.1
      c0,23.2-19.1,42.1-42.7,42.1C588.4,361.3,569.3,342.4,569.3,319.2"/>
    <path fill="#23C12E" d="M332,803c24.7,0,39.5,9.3,39.5,31.6c0,22.2-14.8,31.6-39.5,31.6c-4.5,0-10-0.3-15.8-0.8v35.1H302v-96.1
      C312.2,803.3,321.7,803,332,803 M332.2,854.4c20.2,0,24.7-8.8,24.7-19.8c0-11-4.5-19.6-24.7-19.6c-6.9,0-11.3,0.1-16.1,0.5v38.2
      C321.4,854.2,325.9,854.4,332.2,854.4"/>
    <path fill="#23C12E" d="M377.8,866.7c0-29,16.1-35.6,31.4-35.6c15.4,0,31.6,6.6,31.6,35.6c0,29.1-16.2,35.1-31.6,35.1
      C393.9,901.9,377.8,895.8,377.8,866.7 M426.7,866.7c0-18.8-6.3-24.4-17.4-24.4c-11.1,0-17.6,5.6-17.6,24.4
      c0,18.8,6.4,23.9,17.6,23.9C420.4,890.6,426.7,885.5,426.7,866.7"/>
    <path fill="#23C12E" d="M464.6,832c1.9,2.6,3.8,8.8,4,13.2c2.9-7.3,9.1-11.4,19.1-14.6c1.9,2.3,3.3,7.6,3.6,12.6
      c-16.1,6.5-22.6,7.3-22.6,17.3v39.9h-13.5v-67.7C458.7,832,461,831.9,464.6,832"/>
    <path fill="#23C12E" d="M497,867.4c0-28.3,15.2-36.2,30.9-36.2c6.9,0,12.5,1.9,16.7,5.1c0.8-1.5,1.6-3,2.5-4.3c3.6-0.1,5.9,0,9.5,0.8
      V927c-4.4,1.6-8.9,2.2-13.5,1.6v-34.7c-4.5,5.4-10.8,8-17.8,8C510.4,901.9,497,893.2,497,867.4 M529.1,890.9c6,0,10.8-2.2,14-5.4
      v-40.8c-3.3-1.5-8.1-2.9-12.9-2.9c-8.6,0-19.4,3.2-19.4,24.7C510.8,886.9,519.6,890.9,529.1,890.9"/>
    <path fill="#23C12E" d="M574.1,872.6l0.1-38.7c4.3-1.8,8.7-2.3,13.5-1.8l-0.1,38.3c0,15.1,4.9,20.2,15.1,20.2
      c10.2,0,15.1-5.1,15.1-20.2l-0.1-36.5c4.4-1.8,8.6-2.3,13.5-1.8l0.1,40.5c0,21.3-11.5,29.2-28.5,29.2
      C585.6,901.9,574,893.9,574.1,872.6"/>
    <path fill="#23C12E" d="M644.8,866.5c0-26.4,15.9-35.3,31.8-35.3c15.2,0,26.6,8.1,26.6,27c0,3.2-0.5,7.5-1.6,10.7h-43.1
      c0.7,14.1,6.3,21.8,21.7,21.8c6.7,0,13-0.6,20.9-4c0.5,4.4,0,8.4-1.1,11.3c-6.5,3-13,3.8-21.1,3.8
      C660.6,901.9,644.8,893.5,644.8,866.5 M690.2,858.8c1-11.5-4.3-17.6-13.9-17.6c-10.4,0-15.9,5.9-17.4,17.6H690.2z"/>
    <path fill="#23C12E" d="M745,898.3c-1.2-3.3-1.5-8.1-1-11.5c7.4,3.3,13.6,4.4,20.7,4.4c10.8,0,14.7-2.9,14.7-9.9
      c0-5.4-2.2-7.5-9.5-9.5l-10.2-2.7c-10-2.6-15.2-8.1-15.2-18.3c0-14.8,11.7-19.6,26.4-19.6c6.2,0,12.4,1,17.7,2.9
      c1.2,3.4,1.4,8,1,10.8c-7.5-2.6-13.3-3.3-18.3-3.3c-9.9,0-13.2,2.7-13.2,8.1c0,4.3,2.5,6.4,9.1,8.4l11,3.2
      c10,2.7,14.7,8.1,14.7,18.8c0,16.1-10.8,21.8-27.9,21.8C757.3,901.9,750.8,900.9,745,898.3"/>
    <path fill="#23C12E" d="M803,866.5c0-26.4,15.9-35.3,31.8-35.3c15.2,0,26.6,8.1,26.6,27c0,3.2-0.5,7.5-1.6,10.7h-43.1
      c0.7,14.1,6.3,21.8,21.7,21.8c6.7,0,13-0.6,20.9-4c0.5,4.4,0,8.4-1.1,11.3c-6.5,3-13,3.8-21.1,3.8C818.8,901.9,803,893.5,803,866.5
       M848.5,858.8c1-11.5-4.3-17.6-13.9-17.6c-10.4,0-15.9,5.9-17.4,17.6H848.5z"/>
    <path fill="#23C12E" d="M918.5,814.3v18.3h18.7c0.7,3,0.6,7.5-0.8,11.3h-17.8v25.8c0,11.8,1.8,15.5,16.9,21.4c-0.7,4.4-2.6,8.6-4.9,11
      c-19.8-6.2-25.4-13-25.4-31.7v-53.5C909.4,814.4,913.8,813.8,918.5,814.3"/>
    <path fill="#23C12E" d="M961.9,832c1.9,2.6,3.8,8.8,4,13.2c2.9-7.3,9.1-11.4,19.1-14.6c1.9,2.3,3.3,7.6,3.6,12.6
      c-16.1,6.5-22.6,7.3-22.6,17.3v39.9h-13.5v-67.7C956,832,958.3,831.9,961.9,832"/>
    <path fill="#23C12E" d="M1036.9,893.5c-5.9,5.9-13,8.4-21.3,8.4c-12.2,0-22.1-4.9-22.1-18.8c0-11.7,7.1-16.2,18.7-19.4l24.2-6.7v-2.5
      c0-8.6-5.4-11.8-16.7-11.8c-6.2,0-13.9,1-22,4c-0.4-4.4-0.1-9.3,1.4-12.1c5.2-2.2,13.6-3.4,22.2-3.4c17.6,0,28.6,5.2,28.6,22.2
      v47.1c-2.3,0.5-5.9,0.8-10.2,1C1038.6,899.8,1037.6,896.5,1036.9,893.5 M1019.2,891.2c7.1,0,12.8-2.2,17.2-6v-17.8l-17.6,5.5
      c-7.1,2.2-11.5,3.7-11.5,10C1007.3,889.9,1012.9,891.2,1019.2,891.2"/>
    <path fill="#23C12E" d="M1079.4,814.3v18.3h18.7c0.7,3,0.6,7.5-0.8,11.3h-17.8v25.8c0,11.8,1.8,15.5,16.9,21.4
      c-0.7,4.4-2.6,8.6-4.9,11c-19.8-6.2-25.4-13-25.4-31.7v-53.5C1070.3,814.4,1074.7,813.8,1079.4,814.3"/>
    <path fill="#23C12E" d="M1154,893.5c-5.9,5.9-13,8.4-21.3,8.4c-12.2,0-22.1-4.9-22.1-18.8c0-11.7,7.1-16.2,18.7-19.4l24.2-6.7v-2.5
      c0-8.6-5.4-11.8-16.7-11.8c-6.2,0-13.9,1-22,4c-0.4-4.4-0.1-9.3,1.4-12.1c5.2-2.2,13.6-3.4,22.2-3.4c17.6,0,28.6,5.2,28.6,22.2
      v47.1c-2.3,0.5-5.9,0.8-10.2,1C1155.7,899.8,1154.7,896.5,1154,893.5 M1136.3,891.2c7.1,0,12.8-2.2,17.2-6v-17.8l-17.6,5.5
      c-7.1,2.2-11.5,3.7-11.5,10C1124.4,889.9,1130,891.2,1136.3,891.2"/>
    <path fill="#23C12E" d="M1258.2,894c-4.5,5.2-10.8,7.8-17.8,7.8c-14.8,0-28.3-8.6-28.3-34.4c0-28.3,15.2-36.2,30.9-36.2
      c5.8,0,10.7,1.4,14.7,3.7v-32.4c4.4-1.8,8.8-2.3,13.5-1.9v99.9c-2.3,0.5-5.5,0.8-9.3,1C1260.4,899.5,1258.9,896.8,1258.2,894
       M1244.2,890.9c5.8,0,10.3-1.9,13.5-4.8v-41.6c-3.3-1.4-7.8-2.6-12.4-2.6c-8.6,0-19.4,3.2-19.4,24.7
      C1225.9,886.9,1234.7,890.9,1244.2,890.9"/>
    <path fill="#23C12E" d="M1329,893.5c-5.9,5.9-13,8.4-21.3,8.4c-12.2,0-22.1-4.9-22.1-18.8c0-11.7,7.1-16.2,18.7-19.4l24.2-6.7v-2.5
      c0-8.6-5.4-11.8-16.7-11.8c-6.2,0-13.9,1-22,4c-0.4-4.4-0.1-9.3,1.4-12.1c5.2-2.2,13.6-3.4,22.2-3.4c17.6,0,28.6,5.2,28.6,22.2
      v47.1c-2.3,0.5-5.9,0.8-10.2,1C1330.7,899.8,1329.7,896.5,1329,893.5 M1311.3,891.2c7.1,0,12.8-2.2,17.2-6v-17.8l-17.6,5.5
      c-7.1,2.2-11.5,3.7-11.5,10C1311.3,889.9,1305,891.2,1311.3,891.2"/>
    <path fill="#23C12E" d="M1398.5,832l18.7,53.4l19.1-53.1c4.7-1,9.5-0.6,14,0.8l-27.3,67.4h-11.5l-27.2-67
      C1388.9,831.9,1393.8,831.3,1398.5,832"/>
    <path fill="#23C12E" d="M1458.1,811.8c0-5.5,3.4-8.5,9.3-8.5c5.9,0,9.3,3,9.3,8.5c0,5.6-3.4,8.6-9.3,8.6
      C1461.5,820.5,1458.1,817.5,1458.1,811.8 M1474.1,831.9v68.6h-13.5v-66.9C1465.1,831.9,1469.3,831.5,1474.1,831.9"/>
    <path fill="#23C12E" d="M1535.2,894c-4.5,5.2-10.8,7.8-17.8,7.8c-14.8,0-28.3-8.6-28.3-34.4c0-28.3,15.2-36.2,30.9-36.2
      c5.8,0,10.7,1.4,14.7,3.7v-32.4c4.4-1.8,8.8-2.3,13.5-1.9v99.9c-2.3,0.5-5.5,0.8-9.3,1C1537.4,899.5,1535.9,896.8,1535.2,894
       M1521.2,890.9c5.8,0,10.3-1.9,13.5-4.8v-41.6c-3.3-1.4-7.8-2.6-12.4-2.6c-8.6,0-19.4,3.2-19.4,24.7
      C1502.9,886.9,1511.7,890.9,1521.2,890.9"/>
    <path fill="#23C12E" d="M1606,893.5c-5.9,5.9-13,8.4-21.3,8.4c-12.2,0-22.1-4.9-22.1-18.8c0-11.7,7.1-16.2,18.7-19.4l24.2-6.7v-2.5
      c0-8.6-5.4-11.8-16.7-11.8c-6.2,0-13.9,1-22,4c-0.4-4.4-0.1-9.3,1.4-12.1c5.2-2.2,13.6-3.4,22.2-3.4c17.6,0,28.6,5.2,28.6,22.2
      v47.1c-2.3,0.5-5.9,0.8-10.2,1C1607.7,899.8,1606.7,896.5,1606,893.5 M1588.3,891.2c7.1,0,12.8-2.2,17.2-6v-17.8l-17.6,5.5
      c-7.1,2.2-11.5,3.7-11.5,10C1576.4,889.9,1582,891.2,1588.3,891.2"/>
  </svg>
);

const Auth: React.FC<{ onLogin: () => void }> = ({ onLogin }) => {
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (user === 'Libbsmetarh' && pass === 'METARH1984') {
      onLogin();
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-deep p-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-brand-vibrant rounded-full blur-[150px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-accent-green rounded-full blur-[150px]"></div>
      </div>

      <div className="w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl p-8 lg:p-10 relative z-10 border border-white/20">
        <div className="flex flex-col items-center mb-8">
          <div className="flex items-center gap-6 mb-8">
            <MetarhLogo className="h-14 text-brand-deep w-auto" />
            <div className="w-[1px] h-8 bg-slate-200"></div>
            <LibbsLogoGreen className="h-14 w-auto opacity-100" />
          </div>
          
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-black text-brand-deep tracking-tighter leading-tight uppercase">
              Acesso
            </h2>
            <p className="text-slate-400 font-medium text-base leading-snug max-w-[280px] mx-auto">
              Dashboard de Inteligência METARH.
            </p>
          </div>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-3">
            <div>
              <input 
                type="text" 
                value={user}
                onChange={e => setUser(e.target.value)}
                placeholder="Usuário"
                className={`w-full bg-slate-50 border px-5 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-vibrant/20 transition-all font-bold text-brand-deep text-base ${error ? 'border-rose-300' : 'border-slate-100'}`} 
              />
            </div>
            <div>
              <input 
                type="password" 
                value={pass}
                onChange={e => setPass(e.target.value)}
                placeholder="Senha"
                className={`w-full bg-slate-50 border px-5 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-vibrant/20 transition-all font-bold text-brand-deep text-base ${error ? 'border-rose-300' : 'border-slate-100'}`} 
              />
            </div>
          </div>
          
          {error && (
            <p className="text-rose-500 text-[10px] font-black text-center uppercase tracking-widest animate-pulse">Credenciais inválidas</p>
          )}

          <button 
            type="submit"
            className="w-full bg-brand-medium hover:bg-brand-vibrant text-white font-black py-4 rounded-xl shadow-xl shadow-brand-deep/20 transition-all duration-300 transform hover:-translate-y-1 active:scale-95 text-base mt-2 uppercase tracking-wide"
          >
            Entrar
          </button>
        </form>
        
        <div className="mt-10 text-center border-t border-slate-50 pt-6">
          <span className="text-[10px] text-slate-300 font-bold uppercase tracking-[0.2em]">METARH Consultoria © 2026</span>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>(Tab.DASHBOARD);

  if (!isAuthenticated) {
    return <Auth onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="flex h-screen bg-[#fcfaff] font-sans overflow-hidden">
      {/* Sidebar Navigation */}
      <aside className="w-72 bg-brand-deep flex flex-col shadow-2xl z-50">
        {/* Logo Container - Only METARH symbol, Centered and Enlarged */}
        <div className="p-10 flex-shrink-0 flex justify-center">
          <div className="w-32 text-white">
            <MetarhLogo />
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto">
          <button
            onClick={() => setActiveTab(Tab.DASHBOARD)}
            className={`w-full text-left px-6 py-4 rounded-2xl text-sm font-bold transition-all duration-300 flex items-center gap-4 ${
              activeTab === Tab.DASHBOARD 
                ? 'bg-brand-vibrant text-white shadow-xl shadow-brand-vibrant/30' 
                : 'text-white/60 hover:bg-white/10 hover:text-white'
            }`}
          >
            <i className="fa-solid fa-chart-column w-5"></i>
            <span>Dashboard</span>
          </button>
          
          <button
            onClick={() => setActiveTab(Tab.STRATEGIC)}
            className={`w-full text-left px-6 py-4 rounded-2xl text-sm font-bold transition-all duration-300 flex items-center gap-4 ${
              activeTab === Tab.STRATEGIC 
                ? 'bg-brand-vibrant text-white shadow-xl shadow-brand-vibrant/30' 
                : 'text-white/60 hover:bg-white/10 hover:text-white'
            }`}
          >
            <i className="fa-solid fa-chess w-5"></i>
            <span>Relatório Estratégico</span>
          </button>

          <button
            onClick={() => setActiveTab(Tab.ACTION_PLAN)}
            className={`w-full text-left px-6 py-4 rounded-2xl text-sm font-bold transition-all duration-300 flex items-center gap-4 ${
              activeTab === Tab.ACTION_PLAN 
                ? 'bg-brand-vibrant text-white shadow-xl shadow-brand-vibrant/30' 
                : 'text-white/60 hover:bg-white/10 hover:text-white'
            }`}
          >
            <i className="fa-solid fa-list-check w-5"></i>
            <span>Plano de Ação</span>
          </button>
        </nav>

        {/* Sidebar Footer */}
        <div className="p-6 border-t border-white/5 space-y-4 text-center">
          <div className="text-white/40 text-[10px] font-black uppercase tracking-widest leading-tight">
            Performance Analytics 2025
          </div>
          <div className="text-white/20 text-[9px] font-medium">
            © 2026 METARH Recursos Humanos
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto bg-[#fcfaff] custom-scrollbar">
        {/* Page Content Wrapper */}
        <div className="max-w-[1400px] mx-auto p-12">
          {/* Header Content - Logo side-by-side with Title */}
          <header className="flex flex-col md:flex-row md:items-center justify-between mb-16 gap-8 border-b border-slate-200 pb-12">
            <div className="flex items-center gap-8">
              <div className="flex-shrink-0">
                 <LibbsLogoGreen className="w-64 h-auto opacity-100" />
              </div>
              <h1 className="text-5xl font-black text-brand-deep tracking-tighter">
                {activeTab === Tab.DASHBOARD ? 'Visão Geral de Performance' : 
                 activeTab === Tab.STRATEGIC ? 'Profundidade Estratégica' : 'Direcionamento 2026'}
              </h1>
            </div>
            
            <div className="flex flex-col items-end gap-1 text-brand-deep/60">
              <span className="text-[10px] font-black uppercase tracking-widest bg-slate-100 px-3 py-1 rounded-full">Atualizado: JAN 2026</span>
              <span className="text-lg font-black tracking-tight text-brand-deep">Recrutamento & Seleção</span>
            </div>
          </header>

          <div className="animate-fadeIn">
            {activeTab === Tab.DASHBOARD && <Dashboard />}
            {activeTab === Tab.STRATEGIC && <StrategicReport />}
            {activeTab === Tab.ACTION_PLAN && <ActionPlan />}
          </div>

          <footer className="mt-24 pt-12 border-t border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-4 text-slate-300">
               <div className="w-12 h-[2px] bg-brand-vibrant/20"></div>
               <span className="text-xs font-bold">Inteligência aplicada à aquisição de talentos Libbs</span>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default App;
