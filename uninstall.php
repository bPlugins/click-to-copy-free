<?php
/**
 * Uninstall Click to Copy.
 *
 * WordPress runs this file (instead of an uninstall callback) when the plugin is deleted. Version
 * 2.0.7 registered an uninstall callback (FSActivate::_uninstall_plugin) on sites that opted in to
 * its SDK; that class is no longer shipped, and calling it made deleting the plugin fail on PHP 8.
 * When this file exists, WordPress removes that stale callback itself and runs this file instead.
 *
 * No data is deleted: blocks, ShortCode posts and settings stay, as in every earlier version.
 *
 * @package ClickToCopy
 */

if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}
