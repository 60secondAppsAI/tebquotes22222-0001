package com.tebquotes22222.dto;

import lombok.Getter;
import lombok.Setter;


@Getter @Setter
public class BrowseBidDTO {

	private Integer ownerId;

	private Integer bidId;

	private Integer bidStatus;
	
	private Integer nextOrPrevious;
}

