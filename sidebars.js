// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tutorialSidebar: [
    'intro',

    {
      type: 'category',
      label: 'Foundations',
      items: [
        'project-completion-summary',
      ],
    },

    {
      type: 'category',
      label: 'Module 1 – ROS 2 (Robot Nervous System)',
      items: [
        'modules/module-1-ros2/week-3-overview',
        'modules/module-1-ros2/ros-basics',
        'modules/module-1-ros2/ros-actions-sensors',
      ],
    },

    {
      type: 'category',
      label: 'Module 2 – Gazebo + Unity (Digital Twin)',
      items: [
        'modules/module-2-gazebo-unity/gazebo-simulation',
        'modules/module-2-gazebo-unity/unity-robotics-pipeline',
      ],
    },

    {
      type: 'category',
      label: 'Module 3 – NVIDIA Isaac (AI-Robot Brain)',
      items: [
        'modules/module-3-nvidia-isaac/nvidia-isaac-basics',
        'modules/module-3-nvidia-isaac/isaac-perception-sim2real',
        'modules/module-3-nvidia-isaac/isaac-advanced-topics',
      ],
    },

    {
      type: 'category',
      label: 'Module 4 – Vision-Language-Action + Humanoid Robotics',
      items: [
        'modules/module-4-vision-language-action/vision-language-action',
        'modules/module-4-vision-language-action/humanoid-kinematics-locomotion',
        'modules/module-4-vision-language-action/capstone-project',
      ],
    },

    'course-summary',
  ],
};

module.exports = sidebars;