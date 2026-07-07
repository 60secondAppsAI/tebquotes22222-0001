package com.tebquotes22222.dto;

import lombok.Getter;
import lombok.Setter;


@Getter @Setter
public class BrowseCommentDTO {

	private Integer ownerId;

	private Integer commentId;

	private Integer commentStatus;
	
	private Integer nextOrPrevious;
}

