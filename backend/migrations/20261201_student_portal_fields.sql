-- Migration: Add student portal fields to `students` table
-- Run this once against your database before restarting the backend.

ALTER TABLE `students`
  ADD COLUMN IF NOT EXISTS `parent_name`       VARCHAR(120)  NULL AFTER `gender`,
  ADD COLUMN IF NOT EXISTS `parent_mobile`     VARCHAR(15)   NULL AFTER `parent_name`,
  ADD COLUMN IF NOT EXISTS `academic_session`  VARCHAR(20)   NULL AFTER `address`,
  ADD COLUMN IF NOT EXISTS `programme`         VARCHAR(50)   NULL AFTER `academic_session`,
  ADD COLUMN IF NOT EXISTS `class_name`        VARCHAR(50)   NULL AFTER `programme`,
  ADD COLUMN IF NOT EXISTS `school_name`       VARCHAR(150)  NULL AFTER `class_name`,
  ADD COLUMN IF NOT EXISTS `board`             VARCHAR(50)   NULL AFTER `school_name`,
  ADD COLUMN IF NOT EXISTS `photograph`        VARCHAR(255)  NULL AFTER `board`;

-- Verify the result:
-- DESCRIBE students;
