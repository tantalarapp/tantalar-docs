---
title: Acquisition setup
sidebar:
  order: 2
---

Configure indexers and download clients in Control under Acquisition. An indexer finds releases. A download client transfers the selected release. Import places the completed media in a library.

## Indexers

Add the service endpoint and credentials required by your indexer. Test the connection. Check categories and search results before enabling automation. Remove credentials before sharing diagnostics.

## Usenet

Enable Native Usenet and configure the news-server address, port, TLS settings, credentials and connection limit. Test the connection before you start a transfer.

Repair requires `par2`. Archive extraction requires `7zz` or `7z` with the required archive codecs. The standard image does not bundle these tools. Supply Linux tools and their shared libraries on the container's `PATH` if your workflow needs them. Host macOS executables cannot run in a Linux container.

Password-protected archives are rejected. Allow space for download, repair and extracted output. A completed transfer can still fail repair or import; inspect each stage separately.

## Torrents

Enable Native Torrent and configure its download location. Check the client's status and the title's destination library. Use the [VPN option](/install/vpn/) if you want protected native downloads.

## Search and import

Search for a title, review the release facts and select a release. Follow the job through download and import. Check the Activity view and job failure details if progress stops. Configure quality and wanted versions before enabling recurring acquisition.
