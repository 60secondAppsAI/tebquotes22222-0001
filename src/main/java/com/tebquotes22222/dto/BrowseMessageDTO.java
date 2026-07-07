package com.tebquotes22222.dto;

import lombok.Getter;
import lombok.Setter;


@Getter @Setter
public class BrowseMessageDTO {

	private Integer ownerId;

	private Integer messageId;

	private Integer messageStatus;
	
	private Integer nextOrPrevious;
}

