<?php
namespace OCA\MyNextcloudApp\AppInfo;

use OCP\AppFramework\App;

class Application extends App {
	public const APP_ID = 'my-nextcloud-app';

	public function __construct(array $urlParams = []) {
		parent::__construct(self::APP_ID, $urlParams);
	}
}
